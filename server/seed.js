const { PrismaClient } = require('@prisma/client');
const { PrismaBetterSqlite3 } = require('@prisma/adapter-better-sqlite3');

// Pass an object with the local database url to the adapter
const adapter = new PrismaBetterSqlite3({
  url: 'file:./prisma/dev.db'
});

const prisma = new PrismaClient({ adapter });

async function seed() {
  try {
    await prisma.trafficRecord.deleteMany({}); 
    
    await prisma.trafficRecord.createMany({
      data: [
        { month: 'Jan', visitors: 4000, conversions: 400 },
        { month: 'Feb', visitors: 4500, conversions: 450 },
        { month: 'Mar', visitors: 5100, conversions: 600 },
        { month: 'Apr', visitors: 6200, conversions: 780 },
        { month: 'May', visitors: 7800, conversions: 1100 },
        { month: 'Jun', visitors: 9500, conversions: 1400 },
      ]
    });
    console.log("Database successfully seeded!");
  } catch (err) {
    console.error("Seeding operation failed:", err);
  } finally {
    await prisma.$disconnect();
  }
}

seed();