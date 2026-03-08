const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    try {
        const users = await prisma.user.findMany();
        console.log(`Total Users in DB: ${users.length}`);
        users.forEach(u => console.log(`- ${u.firstName} ${u.lastName} (${u.email})`));

        console.log("\n--- SEARCH TESTS ---");

        async function testSearch(term) {
            const res = await prisma.user.findMany({
                where: {
                    OR: [
                        { firstName: { contains: term } },
                        { lastName: { contains: term } },
                        { email: { contains: term } },
                    ]
                }
            });
            console.log(`Query "${term}" => Found ${res.length} users`);
        }

        await testSearch('Test');
        await testSearch('test');
        await testSearch('Creator');
        await testSearch('Alex'); // Checking if the hardcoded user exists

    } catch (e) {
        console.error(e);
    } finally {
        await prisma.$disconnect();
    }
}

main();
