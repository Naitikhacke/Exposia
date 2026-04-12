'use server';

import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/session';
import { revalidatePath } from 'next/cache';

export async function createPost(formData: FormData) {
    try {
        const session = await getSession();
        if (!session?.userId) {
            return { error: 'Unauthorized' };
        }

        const uploadedUrlsRaw = formData.get('uploadedUrls') as string;
        if (!uploadedUrlsRaw) {
            return { error: 'No files provided' };
        }
        
        const uploadedUrls = JSON.parse(uploadedUrlsRaw) as { name: string, url: string }[];
        if (uploadedUrls.length === 0) {
            return { error: 'No files provided' };
        }

        const title = formData.get('title') as string;
        const description = formData.get('description') as string;
        const tags = formData.get('tags') as string;
        const type = formData.get('type') as string; // 'image', 'video', '3d', '3d_asset'

        // Determine upload type
        let uploadType = 'image';
        if (type === 'video') uploadType = 'video';
        if (type === '3d') uploadType = '3d_model'; // Single file legacy
        if (type === '3d_asset') uploadType = '3d_asset'; // Folder upload

        let mainFileUrl = '';

        for (const fileObj of uploadedUrls) {
            const fileName = fileObj.name;
            const fileUrl = fileObj.url;

            // Detect main file
            if (
                (fileName.endsWith('.gltf') || fileName.endsWith('.glb') || fileName.endsWith('.obj') || fileName.endsWith('.fbx')) &&
                !mainFileUrl
            ) {
                mainFileUrl = fileUrl;
                if (fileName.endsWith('.obj')) uploadType = '3d_asset'; // Ensure type is correct
            }
        }

        // Fallback if single file image/video
        if (!mainFileUrl && uploadedUrls.length === 1 && (uploadType === 'image' || uploadType === 'video')) {
            mainFileUrl = uploadedUrls[0].url;
        }

        if (!mainFileUrl) {
            // As a final fallback if they uploaded multiple images or a sequence
            mainFileUrl = uploadedUrls[0].url;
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
