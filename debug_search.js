/* eslint-disable @typescript-eslint/no-require-imports */
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        console.log("--- ALL USERS ---");
        const users = await prisma.user.findMany();
        console.log(users.map(u => ({ id: u.id, name: `${u.firstName} ${u.lastName}`, email: u.email })));

        console.log("\n--- TESTING SEARCH ---");
        const queries = ['Test', 'test', 'Creator', 'creator', 'testp', 'NonExistent'];

        for (const q of queries) {
            console.log(`\nSearching for: "${q}"`);

            // Replicating searchGlobal logic
            const results = await prisma.user.findMany({
                where: {
                    OR: [
                        { firstName: { contains: q } },
                        { lastName: { contains: q } },
                        { email: { contains: q } },
                    ]
                },
                select: { firstName: true, lastName: true, email: true }
            });
            console.log(`Found ${results.length}:`, results);
        }

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
