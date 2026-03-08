'use server';

import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/session';
import { revalidatePath } from 'next/cache';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';

export async function createPost(formData: FormData) {
    try {
        const session = await getSession();
        if (!session?.userId) {
            return { error: 'Unauthorized' };
        }

        // We expect 'file' or 'files' in formData. For directory upload, multiple 'file' entries exist.
        const files = formData.getAll('file') as File[];
        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const tags = formData.get('tags') as string;
        const type = formData.get('type') as string; // 'image', 'video', '3d', '3d_asset'

        if (!files || files.length === 0) {
            return { error: 'No files provided' };
        }

        // Determine upload type
        let uploadType = 'image';
        if (type === 'video') uploadType = 'video';
        if (type === '3d') uploadType = '3d_model'; // Single file legacy
        if (type === '3d_asset') uploadType = '3d_asset'; // Folder upload

        // Create unique asset ID (folder name)
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
        const assetDirName = `${uniqueSuffix}`;

        // Base upload dir: public/uploads/[userId]/[assetDirName]
        const baseUploadDir = join(process.cwd(), 'public', 'uploads', session.userId as string);
        const assetDir = join(baseUploadDir, assetDirName);

        await mkdir(assetDir, { recursive: true });

        let mainFileUrl = '';

        // Save all files
        for (const file of files) {
            // file.name usually contains the relative path (e.g. "asset/textures/wood.png") or just name
            // webkitRelativePath is not directly available in FormData file objects on server usually, 
            // but often the name property might be preserved or we just save flat if complex.
            // For simplicity and standard behavior, we'll save flat or respect if filename has paths.
            // NOTE: FormData file.name is typically just the basename. 
            // If we strictly need structure, we rely on the client sending paths or just flat for now.
            // Most GLTF/OBJ reference textures by basename.

            const fileName = file.name;
            const buffer = Buffer.from(await file.arrayBuffer());
            const filePath = join(assetDir, fileName);

            await writeFile(filePath, buffer);

            // Detect main file
            if (
                (fileName.endsWith('.gltf') || fileName.endsWith('.glb') || fileName.endsWith('.obj')) &&
                !mainFileUrl
            ) {
                mainFileUrl = `/uploads/${session.userId}/${assetDirName}/${fileName}`;
                if (fileName.endsWith('.obj')) uploadType = '3d_asset'; // Ensure type is correct
            }
        }

        // Fallback if single file image/video
        if (!mainFileUrl && files.length === 1 && (uploadType === 'image' || uploadType === 'video')) {
            mainFileUrl = `/uploads/${session.userId}/${assetDirName}/${files[0].name}`;
        }

        if (!mainFileUrl) {
            return { error: 'No valid main file found (gltf, glb, obj, image, video)' };
        }

        // Create Project
        await prisma.project.create({
            data: {
                userId: session.userId as string,
                title: title || 'Untitled',
                description: description || '',
                imageUrl: uploadType === 'image' ? mainFileUrl : null,
                fileUrl: mainFileUrl,
                uploadType: uploadType
            }
        });

        revalidatePath('/');
        revalidatePath(`/profile/${session.userId}`);

        return { success: true };

    } catch (error) {
        console.error('Upload error:', error);
        return { error: 'Failed to create post' };
    }
}
