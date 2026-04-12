/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function checkLikes() {
    const likes = await prisma.like.findMany();
    console.log('Total Likes:', likes.length);
    if (likes.length > 0) {
        console.log('Likes:', JSON.stringify(likes, null, 2));
    }
    const projects = await prisma.project.findMany({
        include: { _count: { select: { likes: true } } }
    });
    console.log('Projects with likes count:', JSON.stringify(projects.map(p => ({ id: p.id, title: p.title, likes: p._count.likes })), null, 2));
    await prisma.$disconnect();
}

checkLikes();
