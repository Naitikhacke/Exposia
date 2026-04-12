/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        // 1. Create a User
        const user = await prisma.user.upsert({
            where: { email: 'testp@example.com' },
            update: {},
            create: {
                email: 'testp@example.com',
                firstName: 'Test',
                lastName: 'Creator',
                password: 'hashed_dummy_password', // won't use for login, just for existence
                role: 'user',
                field: '3D Artist',
            },
        });

        console.log('User created:', user.id);

        // 2. Create a Project
        const project = await prisma.project.create({
            data: {
                title: 'Futuristic Cityscape',
                description: 'A neon-lit cyberpunk city concept created in Blender.',
                userId: user.id,
                uploadType: 'image', // Simple image for now
                imageUrl: 'https://images.unsplash.com/photo-1605218427306-0343d6123b0d?w=800&q=80',
                fileUrl: 'https://images.unsplash.com/photo-1605218427306-0343d6123b0d?w=800&q=80',
            },
        });

        // 3. Create a 3D Project
        const project3d = await prisma.project.create({
            data: {
                title: 'Floating Drone Model',
                description: 'A low-poly drone model.',
                userId: user.id,
                uploadType: '3d_model',
                // Using a public GLB for testing
                fileUrl: 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/master/2.0/Duck/glTF-Binary/Duck.glb',
                imageUrl: null
            }
        });

        console.log('Projects created:', project.title, project3d.title);

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
