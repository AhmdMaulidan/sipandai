import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt-ts";

const prisma = new PrismaClient();

// Helper function to get a random integer within a range
function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Helper function to get a random number within a range (for percentages)
function getRandomArbitrary(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

async function main() {
  console.log("🌱 Starting seeding process with random data...");

  // 1. Create Users
  console.log("👤 Creating users...");
  const hashedPassword = await bcrypt.hash("password123", 10);

  const adminUser = await prisma.user.upsert({
    where: { email: "admin@village.gov.id" },
    update: {},
    create: {
      email: "admin@village.gov.id",
      name: "Admin Desa",
      role: "admin",
      village: ["bati-bati"],
      password: hashedPassword,
    },
  });

  const auditorUser = await prisma.user.upsert({
    where: { email: "auditor@village.gov.id" },
    update: {},
    create: {
      email: "auditor@village.gov.id",
      name: "Auditor Desa",
      role: "auditor",
      village: ["bati-bati", "sungai-pinang"],
      password: hashedPassword,
    },
  });

  const userDemo = await prisma.user.upsert({
    where: { email: "warga@village.gov.id" },
    update: {},
    create: {
      email: "warga@village.gov.id",
      name: "Warga Desa",
      role: "user",
      password: hashedPassword,
    },
  });

  const secondUser = await prisma.user.upsert({
    where: { email: "warga2@village.gov.id" },
    update: {},
    create: {
      email: "warga2@village.gov.id",
      name: "Warga Desa Lainnya",
      role: "user",
      password: hashedPassword,
    },
  });

  // 2. Create Villages
  console.log("🏘️ Creating villages...");
  const villages = [
    {
      villageName: "Desa Bati-Bati",
      slug: "bati-bati",
      subDistrict: "Bati-Bati",
      regency: "Tanah Laut",
      province: "Kalimantan Selatan",
    },
    {
      villageName: "Desa Sungai Pinang",
      slug: "sungai-pinang",
      subDistrict: "Martapura",
      regency: "Banjar",
      province: "Kalimantan Selatan",
    },
    {
      villageName: "Desa Kertak Hanyar",
      slug: "kertak-hanyar",
      subDistrict: "Kertak Hanyar",
      regency: "Banjar",
      province: "Kalimantan Selatan",
    },
    {
      villageName: "Desa Tambak Rejo",
      slug: "tambak-rejo",
      subDistrict: "Pelaihari",
      regency: "Tanah Laut",
      province: "Kalimantan Selatan",
    },
  ];

  const createdVillages = [];
  for (const village of villages) {
    const createdVillage = await prisma.village.upsert({
      where: { slug: village.slug },
      update: village,
      create: village,
    });
    createdVillages.push(createdVillage);
  }

  // 3. Create Main Categories
  console.log("📊 Creating main budget categories...");
  const mainCategoriesData = [
    { code: "4", name: "PENDAPATAN" },
    { code: "5", name: "BELANJA" },
    { code: "6", name: "PEMBIAYAAN" },
  ];

  for (const cat of mainCategoriesData) {
    await prisma.mainCategory.upsert({
      where: { code: cat.code },
      update: cat,
      create: cat,
    });
  }
  const mainCategories = await prisma.mainCategory.findMany();
  const mainCategoryMap = new Map(mainCategories.map((c) => [c.code, c.id]));

  // 4. Create Sub Categories
  console.log("📈 Creating sub budget categories...");
  const subCategoriesData = [
    // PENDAPATAN
    { code: "4.1", name: "Pendapatan Asli Desa", mainCategoryCode: "4" },
    { code: "4.2", name: "Pendapatan Transfer", mainCategoryCode: "4" },
    { code: "4.3", name: "Pendapatan Lain-lain", mainCategoryCode: "4" },
    // BELANJA
    {
      code: "5.1",
      name: "Bidang Penyelenggaraan Pemerintahan Desa",
      mainCategoryCode: "5",
    },
    {
      code: "5.2",
      name: "Bidang Pelaksanaan Pembangunan Desa",
      mainCategoryCode: "5",
    },
    {
      code: "5.3",
      name: "Bidang Pembinaan Kemasyarakatan",
      mainCategoryCode: "5",
    },
    {
      code: "5.4",
      name: "Bidang Pemberdayaan Masyarakat",
      mainCategoryCode: "5",
    },
    {
      code: "5.5",
      name: "Bidang Penanggulangan Bencana, Keadaan Darurat dan Mendesak Desa",
      mainCategoryCode: "5",
    },
    // PEMBIAYAAN
    { code: "6.1", name: "Penerimaan Pembiayaan", mainCategoryCode: "6" },
    { code: "6.2", name: "Pengeluaran Pembiayaan", mainCategoryCode: "6" },
  ];

  for (const subCat of subCategoriesData) {
    const mainCategoryId = mainCategoryMap.get(subCat.mainCategoryCode);
    if (mainCategoryId) {
      await prisma.subCategory.upsert({
        where: { code: subCat.code },
        update: { name: subCat.name, mainCategoryId },
        create: { code: subCat.code, name: subCat.name, mainCategoryId },
      });
    }
  }
  const subCategories = await prisma.subCategory.findMany();
  const subCategoryMap = new Map(subCategories.map((sc) => [sc.code, sc.id]));

  // 5. Create Budget Periods
  console.log("📅 Creating budget periods...");
  const budgetPeriods = [];
  for (const village of createdVillages) {
    const periods = [
      { year: 2023, periodName: `APBDes 2023`, month: 12, isActive: false },
      { year: 2024, periodName: `APBDes 2024`, month: 12, isActive: false },
      { year: 2025, periodName: `APBDes 2025 (Tahunan)`, month: 0, isActive: false }, // Annual period for 2025
    ];

    // Add monthly periods for 2025 for ALL villages
    for (let month = 1; month <= 12; month++) {
      periods.push({
        year: 2025,
        periodName: `APBDes ${new Date(2025, month - 1, 1).toLocaleString('id-ID', { month: 'long' })} 2025`,
        month: month,
        isActive: month === 6, // Only June is active by default
      });
    }

    for (const period of periods) {
      const budgetPeriod = await prisma.budgetPeriod.upsert({
        where: {
          villageId_periodName: {
            villageId: village.id,
            periodName: period.periodName,
          },
        },
        update: {},
        create: {
          villageId: village.id,
          periodName: period.periodName,
          year: period.year,
          month: period.month,
          isActive: period.isActive,
        },
      });
      budgetPeriods.push(budgetPeriod);
    }
  }

  // 6. Create Budget Items for 2025 periods
  console.log("💰 Creating budget items for 2025...");
  const all2025Periods = budgetPeriods.filter(
    (bp) => bp.year === 2025 && bp.month !== null // Includes both monthly and annual 2025 periods
  );

  // Define budget ranges for different categories (in IDR)
  const budgetRanges = {
    "4.1": { min: 10_000_000, max: 100_000_000 }, // Pendapatan Asli Desa (lower range)
    "4.2.1": { min: 600_000_000, max: 900_000_000 }, // Dana Desa (large range)
    "4.2.2": { min: 20_000_000, max: 150_000_000 }, // Pajak Retribusi (medium range)
    "4.2.3": { min: 300_000_000, max: 500_000_000 }, // Alokasi Dana Desa (large range)
    "4.2.4": { min: 50_000_000, max: 200_000_000 }, // Bantuan Keuangan Provinsi (medium-large)
    "4.2.5": { min: 30_000_000, max: 100_000_000 }, // Bantuan Keuangan Kab/Kota (medium)
    "4.3": { min: 5_000_000, max: 50_000_000 }, // Pendapatan Lain-lain (small range)

    "5.1": { min: 100_000_000, max: 250_000_000 }, // Pemerintahan Desa (large range)
    "5.2": { min: 50_000_000, max: 350_000_000 }, // Pembangunan Desa (variable large range)
    "5.3": { min: 20_000_000, max: 120_000_000 }, // Pembinaan Kemasyarakatan (medium range)
    "5.4": { min: 30_000_000, max: 180_000_000 }, // Pemberdayaan Masyarakat (medium-large)
    "5.5": { min: 5_000_000, max: 80_000_000 }, // Bencana, Darurat, Mendesak (small-medium)

    "6.1": { min: 10_000_000, max: 150_000_000 }, // Penerimaan Pembiayaan (variable)
    "6.2": { min: 10_000_000, max: 100_000_000 }, // Pengeluaran Pembiayaan (variable)
  };

  for (const budgetPeriod of all2025Periods) {
    // Clear existing items for the period to avoid duplicates on re-seed
    await prisma.budgetItem.deleteMany({
      where: { budgetPeriodId: budgetPeriod.id },
    });

    const village = createdVillages.find(
      (v) => v.id === budgetPeriod.villageId
    );
    const villageSlug = village?.slug;

    const budgetTemplateItems = [
      { orderNumber: 2, subCategoryCode: "4.1", itemCode: "4.1.1", description: "Hasil Usaha" },
      { orderNumber: 3, subCategoryCode: "4.1", itemCode: "4.1.2", description: "Hasil Aset" },
      { orderNumber: 4, subCategoryCode: "4.1", itemCode: "4.1.3", description: "Swadaya, Partisipasi dan Gotong Royong" },
      { orderNumber: 5, subCategoryCode: "4.1", itemCode: "4.1.4", description: "Lain-lain Pendapatan Asli Desa" },
      { orderNumber: 7, subCategoryCode: "4.2", itemCode: "4.2.1", description: "Dana Desa" },
      { orderNumber: 8, subCategoryCode: "4.2", itemCode: "4.2.2", description: "Bagian dari Hasil Pajak dan Retribusi Daerah Kabupaten/Kota" },
      { orderNumber: 9, subCategoryCode: "4.2", itemCode: "4.2.3", description: "Alokasi Dana Desa" },
      { orderNumber: 10, subCategoryCode: "4.2", itemCode: "4.2.4", description: "Bantuan Keuangan Provinsi" },
      { orderNumber: 11, subCategoryCode: "4.2", itemCode: "4.2.5", description: "Bantuan Keuangan APBD Kabupaten/Kota" },
      { orderNumber: 13, subCategoryCode: "4.3", itemCode: "4.3.1", description: "Penerimaan dari Hasil Kerjasama antar Desa" },
      { orderNumber: 14, subCategoryCode: "4.3", itemCode: "4.3.2", description: "Penerimaan dari Hasil Kerjasama Desa dengan Pihak Ketiga" },
      { orderNumber: 15, subCategoryCode: "4.3", itemCode: "4.3.3", description: "Penerimaan dari Bantuan Perusahaan yang berlokasi di Desa" },
      { orderNumber: 16, subCategoryCode: "4.3", itemCode: "4.3.4", description: "Hibah dan sumbangan dari Pihak ketiga" },
      { orderNumber: 17, subCategoryCode: "4.3", itemCode: "4.3.5", description: "Koreksi kesalahan Belanja Tahun-Tahun Sebelumnya" },
      { orderNumber: 18, subCategoryCode: "4.3", itemCode: "4.3.6", description: "Bunga Bank" },
      { orderNumber: 19, subCategoryCode: "4.3", itemCode: "4.3.9", description: "Lain-lain Pendapatan Desa yang Sah" },
      // --- BELANJA ---
      { orderNumber: 22, subCategoryCode: "5.1", itemCode: "5.1.1", description: "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa" },
      { orderNumber: 23, subCategoryCode: "5.1", itemCode: "5.1.2", description: "Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan" },
      { orderNumber: 24, subCategoryCode: "5.1", itemCode: "5.1.3", description: "Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan" },
      { orderNumber: 25, subCategoryCode: "5.1", itemCode: "5.1.4", description: "Pertanahan" },
      { orderNumber: 27, subCategoryCode: "5.2", itemCode: "5.2.1", description: "Sub Bidang Pendidikan" },
      { orderNumber: 28, subCategoryCode: "5.2", itemCode: "5.2.2", description: "Sub Bidang Kesehatan" },
      { orderNumber: 29, subCategoryCode: "5.2", itemCode: "5.2.3", description: "Sub Bidang Pekerjaan Umum dan Penataan Ruang" },
      { orderNumber: 30, subCategoryCode: "5.2", itemCode: "5.2.4", description: "Sub Bidang Kawasan Permukiman" },
      { orderNumber: 31, subCategoryCode: "5.2", itemCode: "5.2.5", description: "Sub Bidang Kehutanan dan Lingkungan Hidup" },
      { orderNumber: 32, subCategoryCode: "5.2", itemCode: "5.2.6", description: "Sub Bidang Perhubungan, Komunikasi dan Informatika" },
      { orderNumber: 33, subCategoryCode: "5.2", itemCode: "5.2.7", description: "Sub Bidang Energi dan Sumber Daya Mineral" },
      { orderNumber: 34, subCategoryCode: "5.2", itemCode: "5.2.8", description: "Sub Bidang Pariwisata" },
      { orderNumber: 36, subCategoryCode: "5.3", itemCode: "5.3.1", description: "Sub Bidang Ketenteraman, Ketertiban Umum, dan Pelindungan Masyarakat" },
      { orderNumber: 37, subCategoryCode: "5.3", itemCode: "5.3.2", description: "Kebudayaan dan Keagamaan" },
      { orderNumber: 38, subCategoryCode: "5.3", itemCode: "5.3.3", description: "Kepemudaan dan Olah Raga" },
      { orderNumber: 39, subCategoryCode: "5.3", itemCode: "5.3.4", description: "Kelembagaan Masyarakat" },
      { orderNumber: 41, subCategoryCode: "5.4", itemCode: "5.4.1", description: "Sub Bidang Kelautan dan Perikanan" },
      { orderNumber: 42, subCategoryCode: "5.4", itemCode: "5.4.2", description: "Sub Bidang Pertanian dan Peternakan" },
      { orderNumber: 43, subCategoryCode: "5.4", itemCode: "5.4.3", description: "Peningkatan Kapasitas Aparatur Desa" },
      { orderNumber: 44, subCategoryCode: "5.4", itemCode: "5.4.4", description: "Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga" },
      { orderNumber: 45, subCategoryCode: "5.4", itemCode: "5.4.5", description: "Koperasi, Usaha Mikro Kecil dan Menengah (UMKM)" },
      { orderNumber: 46, subCategoryCode: "5.4", itemCode: "5.4.6", description: "Dukungan Penanaman Modal" },
      { orderNumber: 47, subCategoryCode: "5.4", itemCode: "5.4.7", description: "Perdagangan dan Perindustrian" },
      { orderNumber: 49, subCategoryCode: "5.5", itemCode: "5.5.1", description: "Penanggulangan Bencana" },
      { orderNumber: 50, subCategoryCode: "5.5", itemCode: "5.5.2", description: "Keadaan Darurat" },
      { orderNumber: 51, subCategoryCode: "5.5", itemCode: "5.5.3", description: "Mendesak" },
      // --- PEMBIAYAAN ---
      { orderNumber: 54, subCategoryCode: "6.1", itemCode: "6.1.1", description: "SILPA Tahun Sebelumnya" },
      { orderNumber: 55, subCategoryCode: "6.1", itemCode: "6.1.2", description: "Pencairan Dana Cadangan" },
      { orderNumber: 56, subCategoryCode: "6.1", itemCode: "6.1.3", description: "Hasil Penjualan Kekayaan Desa yang Dipisahkan" },
      { orderNumber: 57, subCategoryCode: "6.1", itemCode: "6.1.4", description: "Penerimaan Pinjaman/Utang Lainnya" },
      { orderNumber: 59, subCategoryCode: "6.2", itemCode: "6.2.1", description: "Pembentukan Dana Cadangan" },
      { orderNumber: 60, subCategoryCode: "6.2", itemCode: "6.2.2", description: "Penyertaan Modal Desa" },
      { orderNumber: 61, subCategoryCode: "6.2", itemCode: "6.2.3", description: "Pembayaran Utang Pokok" },
    ];

    for (const item of budgetTemplateItems) {
      if (!item.subCategoryCode) {
        continue;
      }

      const mainCategoryCode = item.subCategoryCode.split(".")[0];
      const mainCategoryId = mainCategoryMap.get(mainCategoryCode);
      const subCategoryId = subCategoryMap.get(item.subCategoryCode);

      if (mainCategoryId && subCategoryId) {
        // Determine budget amount based on itemCode/subCategoryCode or a default
        let minBudget = 10_000_000;
        let maxBudget = 100_000_000;

        // Try specific item code range first
        if (budgetRanges[item.itemCode as keyof typeof budgetRanges]) {
          minBudget = budgetRanges[item.itemCode as keyof typeof budgetRanges].min;
          maxBudget = budgetRanges[item.itemCode as keyof typeof budgetRanges].max;
        }
        // Then try sub category code range
        else if (budgetRanges[item.subCategoryCode as keyof typeof budgetRanges]) {
          minBudget = budgetRanges[item.subCategoryCode as keyof typeof budgetRanges].min;
          maxBudget = budgetRanges[item.subCategoryCode as keyof typeof budgetRanges].max;
        }
        // Fallback to main category range or a very general range
        else if (budgetRanges[mainCategoryCode as keyof typeof budgetRanges]) {
             minBudget = budgetRanges[mainCategoryCode as keyof typeof budgetRanges].min;
             maxBudget = budgetRanges[mainCategoryCode as keyof typeof budgetRanges].max;
        } else {
             // Default for unlisted items
             minBudget = 1_000_000;
             maxBudget = 20_000_000;
        }


        // Scale budget for monthly periods (annual budget divided by 12)
        // Or if it's the annual period, use the full amount.
        let baseBudgetAmount: number;
        if (budgetPeriod.month === 0) { // Annual period
          baseBudgetAmount = getRandomInt(minBudget, maxBudget);
        } else { // Monthly period
          // For monthly items, divide the potential annual budget by 12
          baseBudgetAmount = getRandomInt(minBudget / 12, maxBudget / 12);
        }

        const budgetAmount = baseBudgetAmount;

        // Calculate realization:
        // For monthly periods, realization increases up to the current month.
        // For annual periods (month: 0), it represents the overall realization.
        let realization: number;
        let completionPercentage: number;

        if (budgetPeriod.month && budgetPeriod.month > 0) { // Monthly period
            // Realization for a month should be proportional to the month number, plus some randomness
            const monthFactor = budgetPeriod.month / 12; // e.g., June (6) = 0.5
            completionPercentage = getRandomArbitrary(monthFactor * 0.7, monthFactor * 1.1); // e.g., for June, 35-55%
            realization = Math.floor(budgetAmount * completionPercentage);
            if (realization > budgetAmount) realization = budgetAmount; // Cap at budget amount
        } else { // Annual period (month: 0)
            // For annual periods, a general realization percentage
            completionPercentage = getRandomArbitrary(0.6, 0.9); // 60-90% for annual
            realization = Math.floor(budgetAmount * completionPercentage);
        }

        await prisma.budgetItem.create({
          data: {
            budgetPeriodId: budgetPeriod.id,
            mainCategoryId: mainCategoryId,
            subCategoryId: subCategoryId,
            itemCode: item.itemCode,
            description: item.description,
            budgetAmount: budgetAmount,
            realization: realization,
            notes:
              budgetAmount > 0
                ? `Realisasi sampai ${budgetPeriod.periodName.includes('Tahunan') ? 'akhir periode' : new Date(budgetPeriod.year, (budgetPeriod.month || 1) - 1, 1).toLocaleString('id-ID', { month: 'long' })} ${budgetPeriod.year}: ${Math.round(
                    (realization / budgetAmount) * 100
                  )}%`
                : "",
          },
        });
      }
    }
    console.log(
      `✅ Created budget items for ${village?.villageName} - ${budgetPeriod.periodName}`
    );
  }

  console.log("💬 Creating sample comments for June 2025...");
  await prisma.villageComment.deleteMany({}); // Clear existing comments

  await prisma.villageComment.createMany({
    data: [
      {
        text: "Terima kasih atas transparansi anggaran Juni 2025.",
        userId: userDemo.id,
        VillageSlug: "bati-bati",
      },
      {
        text: "Mohon penjelasan lebih detail mengenai realisasi Dana Desa bulan Juni.",
        userId: userDemo.id,
        VillageSlug: "bati-bati",
      },
      {
        text: "Bagus sekali realisasi pembangunan infrastruktur di bulan Juni.",
        userId: userDemo.id,
        VillageSlug: "sungai-pinang",
      },
      {
        text: "Saran untuk meningkatkan program pertanian di semester kedua 2025.",
        userId: userDemo.id,
        VillageSlug: "kertak-hanyar",
      },
      {
        text: "Mohon info jadwal musrenbangdes untuk periode Juli-Desember 2025.",
        userId: userDemo.id,
        VillageSlug: "bati-bati",
      },
      {
        text: "Apakah ada program pemberdayaan UMKM untuk desa kita?",
        userId: secondUser.id,
        VillageSlug: "bati-bati",
      },
      {
        text: "Berharap ada peningkatan anggaran untuk pendidikan.",
        userId: secondUser.id,
        VillageSlug: "sungai-pinang",
      },
      {
        text: "Bagaimana rencana penggunaan dana cadangan?",
        userId: secondUser.id,
        VillageSlug: "kertak-hanyar",
      },
      {
        text: "Mohon perhatian untuk perbaikan jalan di RT 03.",
        userId: secondUser.id,
        VillageSlug: "tambak-rejo",
      },
    ],
    skipDuplicates: true,
  });

  console.log("✅ Seeding completed successfully!");
  console.log("\n📊 Summary:");
  console.log(`- Users: ${await prisma.user.count()}`);
  console.log(`- Villages: ${await prisma.village.count()}`);
  console.log(`- Main Categories: ${await prisma.mainCategory.count()}`);
  console.log(`- Sub Categories: ${await prisma.subCategory.count()}`);
  console.log(`- Budget Periods: ${await prisma.budgetPeriod.count()}`);
  console.log(`- Budget Items: ${await prisma.budgetItem.count()}`);
  console.log(`- Comments: ${await prisma.villageComment.count()}`);

  console.log("\n📅 Budget Periods Created:");
  const periods = await prisma.budgetPeriod.findMany({
    include: { village: true },
    orderBy: [
      { village: { villageName: "asc" } },
      { year: "asc" },
      { month: "asc" },
    ],
  });

  periods.forEach((period) => {
    const status = period.isActive ? "✅ ACTIVE" : "⏸️ Inactive";
    const monthName = period.month ? new Date(period.year, period.month - 1, 1).toLocaleString('id-ID', { month: 'long' }) : 'Tahunan';
    console.log(
      `- ${period.village.villageName}: APBDes ${monthName} ${period.year} ${status}`
    );
  });

  console.log("\n🔐 Login credentials:");
  console.log("Admin: admin@village.gov.id / password123");
  console.log("Auditor: auditor@village.gov.id / password123");
  console.log("User: warga@village.gov.id / password123");
  console.log("User 2: warga2@village.gov.id / password123");
}

main()
  .catch(async (e) => {
    console.error("❌ Error during seeding:", e);
    await prisma.$disconnect();
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });