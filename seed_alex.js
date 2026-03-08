const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        // Upsert Alex Rivera
        const alex = await prisma.user.upsert({
            where: { email: 'alex@exposia.com' },
            update: {},
            create: {
                email: 'alex@exposia.com',
                firstName: 'Alex',
                lastName: 'Rivera',
                password: 'hashed_dummy_password',
                role: 'user',
                field: 'Pro Artist',
            },
        });

        console.log('User created/updated:', alex.firstName, alex.lastName);

        // Create a project for Alex so he has content
        await prisma.project.create({
            data: {
                title: 'Neon Genesis',
                description: 'Concept art for a new cyberpunk series.',
                userId: alex.id,
                uploadType: 'image',
                imageUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop', // Using his avatar as art for now or generic
                fileUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=1000&auto=format&fit=crop'
            }
        })
        console.log('Project created for Alex');

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
