import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt-ts";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seeding process...");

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
    { code: "1", name: "PENDAPATAN" },
    { code: "2", name: "BELANJA" },
    { code: "3", name: "PEMBIAYAAN" },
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
    { code: "1.1", name: "Pendapatan Asli Desa", mainCategoryCode: "1" },
    { code: "1.2", name: "Pendapatan Transfer", mainCategoryCode: "1" },
    { code: "1.3", name: "Pendapatan Lain-lain", mainCategoryCode: "1" },
    // BELANJA
    {
      code: "2.1",
      name: "Bidang Penyelenggaraan Pemerintahan Desa",
      mainCategoryCode: "2",
    },
    {
      code: "2.2",
      name: "Bidang Pelaksanaan Pembangunan Desa",
      mainCategoryCode: "2",
    },
    {
      code: "2.3",
      name: "Bidang Pembinaan Kemasyarakatan",
      mainCategoryCode: "2",
    },
    {
      code: "2.4",
      name: "Bidang Pemberdayaan Masyarakat",
      mainCategoryCode: "2",
    },
    {
      code: "2.5",
      name: "Bidang Penanggulangan Bencana, Keadaan Darurat dan Mendesak Desa",
      mainCategoryCode: "2",
    },
    // PEMBIAYAAN
    { code: "3.1", name: "Penerimaan Pembiayaan", mainCategoryCode: "3" },
    { code: "3.2", name: "Pengeluaran Pembiayaan", mainCategoryCode: "3" },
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
    // Create budget periods for 2024, 2025, and June 2025
    const periods = [
      { year: 2023, periodName: `APBDes 2023`, month: 12, isActive: false },
      { year: 2024, periodName: `APBDes 2024`, month: 12, isActive: false },
      { year: 2025, periodName: `APBDes 2025`, month: 1, isActive: false },
      { year: 2025, periodName: `APBDes Juni 2025`, month: 6, isActive: true }, // June 2025 as active
    ];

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

  // 6. Create Budget Items for June 2025 periods
  console.log("💰 Creating budget items for June 2025...");
  const june2025Periods = budgetPeriods.filter(
    (bp) => bp.month === 6 && bp.year === 2025
  );

  // Sample budget amounts for different villages (in IDR)
  const villageBudgetData = {
    "bati-bati": {
      "1.2.1": 850000000, // Dana Desa
      "1.2.3": 450000000, // Alokasi Dana Desa
      "2.1.1": 180000000, // Belanja Pemerintahan
      "2.2.3": 300000000, // Pekerjaan Umum
      "2.4.2": 120000000, // Pertanian dan Peternakan
    },
    "sungai-pinang": {
      "1.2.1": 750000000, // Dana Desa
      "1.2.3": 400000000, // Alokasi Dana Desa
      "2.1.1": 160000000, // Belanja Pemerintahan
      "2.2.1": 200000000, // Pendidikan
      "2.4.1": 150000000, // Kelautan dan Perikanan
    },
    "kertak-hanyar": {
      "1.2.1": 700000000, // Dana Desa
      "1.2.3": 380000000, // Alokasi Dana Desa
      "2.1.1": 150000000, // Belanja Pemerintahan
      "2.2.4": 250000000, // Kawasan Permukiman
      "2.3.2": 80000000, // Kebudayaan dan Keagamaan
    },
    "tambak-rejo": {
      "1.2.1": 650000000, // Dana Desa
      "1.2.3": 350000000, // Alokasi Dana Desa
      "2.1.1": 140000000, // Belanja Pemerintahan
      "2.2.2": 220000000, // Kesehatan
      "2.3.3": 95000000, // Kepemudaan dan Olah Raga
    },
  };

  for (const budgetPeriod of june2025Periods) {
    // Clear existing items for the period to avoid duplicates on re-seed
    await prisma.budgetItem.deleteMany({
      where: { budgetPeriodId: budgetPeriod.id },
    });

    // Get village slug from the budget period
    const village = createdVillages.find(
      (v) => v.id === budgetPeriod.villageId
    );
    const villageSlug = village?.slug;
    const budgetData = villageSlug
      ? villageBudgetData[villageSlug as keyof typeof villageBudgetData]
      : {};

    const budgetTemplateItems = [
      // --- PENDAPATAN ---
      {
        orderNumber: 2,
        subCategoryCode: "1.1",
        itemCode: "1.1.1",
        description: "Hasil Usaha",
      },
      {
        orderNumber: 3,
        subCategoryCode: "1.1",
        itemCode: "1.1.2",
        description: "Hasil Aset",
      },
      {
        orderNumber: 4,
        subCategoryCode: "1.1",
        itemCode: "1.1.3",
        description: "Swadaya, Partisipasi dan Gotong Royong",
      },
      {
        orderNumber: 5,
        subCategoryCode: "1.1",
        itemCode: "1.1.4",
        description: "Lain-lain Pendapatan Asli Desa",
      },
      {
        orderNumber: 7,
        subCategoryCode: "1.2",
        itemCode: "1.2.1",
        description: "Dana Desa",
      },
      {
        orderNumber: 8,
        subCategoryCode: "1.2",
        itemCode: "1.2.2",
        description:
          "Bagian dari Hasil Pajak dan Retribusi Daerah Kabupaten/Kota",
      },
      {
        orderNumber: 9,
        subCategoryCode: "1.2",
        itemCode: "1.2.3",
        description: "Alokasi Dana Desa",
      },
      {
        orderNumber: 10,
        subCategoryCode: "1.2",
        itemCode: "1.2.4",
        description: "Bantuan Keuangan Provinsi",
      },
      {
        orderNumber: 11,
        subCategoryCode: "1.2",
        itemCode: "1.2.5",
        description: "Bantuan Keuangan APBD Kabupaten/Kota",
      },
      {
        orderNumber: 13,
        subCategoryCode: "1.3",
        itemCode: "1.3.1",
        description: "Penerimaan dari Hasil Kerjasama antar Desa",
      },
      {
        orderNumber: 14,
        subCategoryCode: "1.3",
        itemCode: "1.3.2",
        description: "Penerimaan dari Hasil Kerjasama Desa dengan Pihak Ketiga",
      },
      {
        orderNumber: 15,
        subCategoryCode: "1.3",
        itemCode: "1.3.3",
        description:
          "Penerimaan dari Bantuan Perusahaan yang berlokasi di Desa",
      },
      {
        orderNumber: 16,
        subCategoryCode: "1.3",
        itemCode: "1.3.4",
        description: "Hibah dan sumbangan dari Pihak ketiga",
      },
      {
        orderNumber: 17,
        subCategoryCode: "1.3",
        itemCode: "1.3.5",
        description: "Koreksi kesalahan Belanja Tahun-Tahun Sebelumnya",
      },
      {
        orderNumber: 18,
        subCategoryCode: "1.3",
        itemCode: "1.3.6",
        description: "Bunga Bank",
      },
      {
        orderNumber: 19,
        subCategoryCode: "1.3",
        itemCode: "1.3.9",
        description: "Lain-lain Pendapatan Desa yang Sah",
      },
      // --- BELANJA ---
      {
        orderNumber: 22,
        subCategoryCode: "2.1",
        itemCode: "2.1.1",
        description:
          "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      },
      {
        orderNumber: 23,
        subCategoryCode: "2.1",
        itemCode: "2.1.2",
        description:
          "Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
      },
      {
        orderNumber: 24,
        subCategoryCode: "2.1",
        itemCode: "2.1.3",
        description:
          "Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
      },
      {
        orderNumber: 25,
        subCategoryCode: "2.1",
        itemCode: "2.1.4",
        description: "Pertanahan",
      },
      {
        orderNumber: 27,
        subCategoryCode: "2.2",
        itemCode: "2.2.1",
        description: "Sub Bidang Pendidikan",
      },
      {
        orderNumber: 28,
        subCategoryCode: "2.2",
        itemCode: "2.2.2",
        description: "Sub Bidang Kesehatan",
      },
      {
        orderNumber: 29,
        subCategoryCode: "2.2",
        itemCode: "2.2.3",
        description: "Sub Bidang Pekerjaan Umum dan Penataan Ruang",
      },
      {
        orderNumber: 30,
        subCategoryCode: "2.2",
        itemCode: "2.2.4",
        description: "Sub Bidang Kawasan Permukiman",
      },
      {
        orderNumber: 31,
        subCategoryCode: "2.2",
        itemCode: "2.2.5",
        description: "Sub Bidang Kehutanan dan Lingkungan Hidup",
      },
      {
        orderNumber: 32,
        subCategoryCode: "2.2",
        itemCode: "2.2.6",
        description: "Sub Bidang Perhubungan, Komunikasi dan Informatika",
      },
      {
        orderNumber: 33,
        subCategoryCode: "2.2",
        itemCode: "2.2.7",
        description: "Sub Bidang Energi dan Sumber Daya Mineral",
      },
      {
        orderNumber: 34,
        subCategoryCode: "2.2",
        itemCode: "2.2.8",
        description: "Sub Bidang Pariwisata",
      },
      {
        orderNumber: 36,
        subCategoryCode: "2.3",
        itemCode: "2.3.1",
        description:
          "Sub Bidang Ketenteraman, Ketertiban Umum, dan Pelindungan Masyarakat",
      },
      {
        orderNumber: 37,
        subCategoryCode: "2.3",
        itemCode: "2.3.2",
        description: "Kebudayaan dan Keagamaan",
      },
      {
        orderNumber: 38,
        subCategoryCode: "2.3",
        itemCode: "2.3.3",
        description: "Kepemudaan dan Olah Raga",
      },
      {
        orderNumber: 39,
        subCategoryCode: "2.3",
        itemCode: "2.3.4",
        description: "Kelembagaan Masyarakat",
      },
      {
        orderNumber: 41,
        subCategoryCode: "2.4",
        itemCode: "2.4.1",
        description: "Sub Bidang Kelautan dan Perikanan",
      },
      {
        orderNumber: 42,
        subCategoryCode: "2.4",
        itemCode: "2.4.2",
        description: "Sub Bidang Pertanian dan Peternakan",
      },
      {
        orderNumber: 43,
        subCategoryCode: "2.4",
        itemCode: "2.4.3",
        description: "Peningkatan Kapasitas Aparatur Desa",
      },
      {
        orderNumber: 44,
        subCategoryCode: "2.4",
        itemCode: "2.4.4",
        description: "Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga",
      },
      {
        orderNumber: 45,
        subCategoryCode: "2.4",
        itemCode: "2.4.5",
        description: "Koperasi, Usaha Mikro Kecil dan Menengah (UMKM)",
      },
      {
        orderNumber: 46,
        subCategoryCode: "2.4",
        itemCode: "2.4.6",
        description: "Dukungan Penanaman Modal",
      },
      {
        orderNumber: 47,
        subCategoryCode: "2.4",
        itemCode: "2.4.7",
        description: "Perdagangan dan Perindustrian",
      },
      {
        orderNumber: 49,
        subCategoryCode: "2.5",
        itemCode: "2.5.1",
        description: "Penanggulangan Bencana",
      },
      {
        orderNumber: 50,
        subCategoryCode: "2.5",
        itemCode: "2.5.2",
        description: "Keadaan Darurat",
      },
      {
        orderNumber: 51,
        subCategoryCode: "2.5",
        itemCode: "2.5.3",
        description: "Mendesak",
      },
      // --- PEMBIAYAAN ---
      {
        orderNumber: 54,
        subCategoryCode: "3.1",
        itemCode: "3.1.1",
        description: "SILPA Tahun Sebelumnya",
      },
      {
        orderNumber: 55,
        subCategoryCode: "3.1",
        itemCode: "3.1.2",
        description: "Pencairan Dana Cadangan",
      },
      {
        orderNumber: 56,
        subCategoryCode: "3.1",
        itemCode: "3.1.3",
        description: "Hasil Penjualan Kekayaan Desa yang Dipisahkan",
      },
      {
        orderNumber: 57,
        subCategoryCode: "3.1",
        itemCode: "3.1.4",
        description: "Penerimaan Pinjaman/Utang Lainnya",
      },
      {
        orderNumber: 59,
        subCategoryCode: "3.2",
        itemCode: "3.2.1",
        description: "Pembentukan Dana Cadangan",
      },
      {
        orderNumber: 60,
        subCategoryCode: "3.2",
        itemCode: "3.2.2",
        description: "Penyertaan Modal Desa",
      },
      {
        orderNumber: 61,
        subCategoryCode: "3.2",
        itemCode: "3.2.3",
        description: "Pembayaran Utang Pokok",
      },
    ];

    for (const item of budgetTemplateItems) {
      if (!item.subCategoryCode) {
        continue;
      }

      const mainCategoryCode = item.subCategoryCode.split(".")[0];
      const mainCategoryId = mainCategoryMap.get(mainCategoryCode);
      const subCategoryId = subCategoryMap.get(item.subCategoryCode);

      if (mainCategoryId && subCategoryId) {
        // Get budget amount from village-specific data, default to 0
        const budgetAmount =
          budgetData[item.itemCode as keyof typeof budgetData] || 0;
        // Set realization to 40-70% of budget amount for realistic data
        const realizationPercentage = 0.4 + Math.random() * 0.3; // 40-70%
        const realization = Math.floor(budgetAmount * realizationPercentage);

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
                ? `Realisasi sampai Juni 2025: ${Math.round(
                    realizationPercentage * 100
                  )}%`
                : "",
          },
        });
      }
    }

    console.log(
      `✅ Created budget items for ${village?.villageName} - June 2025`
    );
  }

  // 7. Create Sample Comments for June 2025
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
    console.log(
      `- ${period.village.villageName}: ${period.periodName} ${status}`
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
