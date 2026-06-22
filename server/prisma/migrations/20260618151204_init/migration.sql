-- CreateTable
CREATE TABLE "TrafficRecord" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "month" TEXT NOT NULL,
    "visitors" INTEGER NOT NULL,
    "conversions" INTEGER NOT NULL
);
