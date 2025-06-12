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
      village:['bati-bati'],
      password: hashedPassword,
    },
  });

  const auditorUser = await prisma.user.upsert({
    where: { email: "auditor@village.gov.id" },
    update: {},
    create: {
      email: "auditor@village.gov.id",
      name: "auditor Desa",
      role: "auditor",
      village:['bati-bati','sungai-pinang'],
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

  // 3. Create Budget Categories (APBDes Structure)
  console.log("📊 Creating budget categories...");
  const budgetCategories = [
    // PENDAPATAN
    {
      code: "4",
      name: "PENDAPATAN",
      parentCode: null,
      level: 1,
      isParent: true,
    },
    {
      code: "4.1",
      name: "Pendapatan Asli Desa",
      parentCode: "4",
      level: 2,
      isParent: true,
    },
    {
      code: "4.1.1",
      name: "Hasil Usaha",
      parentCode: "4.1",
      level: 3,
      isParent: false,
    },
    {
      code: "4.1.2",
      name: "Hasil Aset",
      parentCode: "4.1",
      level: 3,
      isParent: false,
    },
    {
      code: "4.1.3",
      name: "Swadaya, Partisipasi dan Gotong Royong",
      parentCode: "4.1",
      level: 3,
      isParent: false,
    },
    {
      code: "4.1.4",
      name: "Lain-lain Pendapatan Asli Desa",
      parentCode: "4.1",
      level: 3,
      isParent: false,
    },

    {
      code: "4.2",
      name: "Transfer",
      parentCode: "4",
      level: 2,
      isParent: true,
    },
    {
      code: "4.2.1",
      name: "Dana Desa",
      parentCode: "4.2",
      level: 3,
      isParent: false,
    },
    {
      code: "4.2.2",
      name: "Bagi Hasil Pajak dan Retribusi",
      parentCode: "4.2",
      level: 3,
      isParent: false,
    },
    {
      code: "4.2.3",
      name: "Alokasi Dana Desa",
      parentCode: "4.2",
      level: 3,
      isParent: false,
    },
    {
      code: "4.2.4",
      name: "Bantuan Keuangan Provinsi",
      parentCode: "4.2",
      level: 3,
      isParent: false,
    },
    {
      code: "4.2.5",
      name: "Bantuan Keuangan Kabupaten/Kota",
      parentCode: "4.2",
      level: 3,
      isParent: false,
    },

    {
      code: "4.3",
      name: "Pendapatan Lain-lain",
      parentCode: "4",
      level: 2,
      isParent: true,
    },
    {
      code: "4.3.1",
      name: "Hibah dan Sumbangan dari Pihak Ketiga",
      parentCode: "4.3",
      level: 3,
      isParent: false,
    },
    {
      code: "4.3.2",
      name: "Lain-lain Pendapatan Desa yang Sah",
      parentCode: "4.3",
      level: 3,
      isParent: false,
    },

    // BELANJA
    { code: "5", name: "BELANJA", parentCode: null, level: 1, isParent: true },
    {
      code: "5.1",
      name: "Bidang Penyelenggaraan Pemerintahan Desa",
      parentCode: "5",
      level: 2,
      isParent: true,
    },
    {
      code: "5.1.1",
      name: "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa",
      parentCode: "5.1",
      level: 3,
      isParent: false,
    },
    {
      code: "5.1.2",
      name: "Sarana dan Prasarana Pemerintahan Desa",
      parentCode: "5.1",
      level: 3,
      isParent: false,
    },
    {
      code: "5.1.3",
      name: "Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan",
      parentCode: "5.1",
      level: 3,
      isParent: false,
    },
    {
      code: "5.1.4",
      name: "Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan",
      parentCode: "5.1",
      level: 3,
      isParent: false,
    },
    {
      code: "5.1.5",
      name: "Pertanahan",
      parentCode: "5.1",
      level: 3,
      isParent: false,
    },

    {
      code: "5.2",
      name: "Bidang Pelaksanaan Pembangunan Desa",
      parentCode: "5",
      level: 2,
      isParent: true,
    },
    {
      code: "5.2.1",
      name: "Pendidikan",
      parentCode: "5.2",
      level: 3,
      isParent: false,
    },
    {
      code: "5.2.2",
      name: "Kesehatan",
      parentCode: "5.2",
      level: 3,
      isParent: false,
    },
    {
      code: "5.2.3",
      name: "Pekerjaan Umum dan Penataan Ruang",
      parentCode: "5.2",
      level: 3,
      isParent: false,
    },
    {
      code: "5.2.4",
      name: "Kawasan Permukiman",
      parentCode: "5.2",
      level: 3,
      isParent: false,
    },
    {
      code: "5.2.5",
      name: "Kehutanan dan Lingkungan Hidup",
      parentCode: "5.2",
      level: 3,
      isParent: false,
    },
    {
      code: "5.2.6",
      name: "Perhubungan, Komunikasi dan Informatika",
      parentCode: "5.2",
      level: 3,
      isParent: false,
    },
    {
      code: "5.2.7",
      name: "Energi dan Pertambangan",
      parentCode: "5.2",
      level: 3,
      isParent: false,
    },
    {
      code: "5.2.8",
      name: "Pariwisata",
      parentCode: "5.2",
      level: 3,
      isParent: false,
    },

    {
      code: "5.3",
      name: "Bidang Pembinaan Kemasyarakatan",
      parentCode: "5",
      level: 2,
      isParent: true,
    },
    {
      code: "5.3.1",
      name: "Ketentraman, Ketertiban Umum dan Pelindungan Masyarakat",
      parentCode: "5.3",
      level: 3,
      isParent: false,
    },
    {
      code: "5.3.2",
      name: "Kebudayaan dan Keagamaan",
      parentCode: "5.3",
      level: 3,
      isParent: false,
    },
    {
      code: "5.3.3",
      name: "Kepemudaan dan Olahraga",
      parentCode: "5.3",
      level: 3,
      isParent: false,
    },
    {
      code: "5.3.4",
      name: "Kelembagaan Masyarakat",
      parentCode: "5.3",
      level: 3,
      isParent: false,
    },

    {
      code: "5.4",
      name: "Bidang Pemberdayaan Masyarakat",
      parentCode: "5",
      level: 2,
      isParent: true,
    },
    {
      code: "5.4.1",
      name: "Kelautan dan Perikanan",
      parentCode: "5.4",
      level: 3,
      isParent: false,
    },
    {
      code: "5.4.2",
      name: "Pertanian dan Peternakan",
      parentCode: "5.4",
      level: 3,
      isParent: false,
    },
    {
      code: "5.4.3",
      name: "Peningkatan Kapasitas Aparatur Desa",
      parentCode: "5.4",
      level: 3,
      isParent: false,
    },
    {
      code: "5.4.4",
      name: "Pemberdayaan Perempuan, Pelindungan Anak dan Keluarga",
      parentCode: "5.4",
      level: 3,
      isParent: false,
    },
    {
      code: "5.4.5",
      name: "Koperasi, Usaha Mikro Kecil dan Menengah",
      parentCode: "5.4",
      level: 3,
      isParent: false,
    },
    {
      code: "5.4.6",
      name: "Dukungan Penanaman Modal",
      parentCode: "5.4",
      level: 3,
      isParent: false,
    },

    {
      code: "5.5",
      name: "Bidang Penanggulangan Bencana, Darurat dan Mendesak",
      parentCode: "5",
      level: 2,
      isParent: true,
    },
    {
      code: "5.5.1",
      name: "Penanggulangan Bencana",
      parentCode: "5.5",
      level: 3,
      isParent: false,
    },
    {
      code: "5.5.2",
      name: "Keadaan Darurat",
      parentCode: "5.5",
      level: 3,
      isParent: false,
    },
    {
      code: "5.5.3",
      name: "Keadaan Mendesak",
      parentCode: "5.5",
      level: 3,
      isParent: false,
    },
  ];

  for (const category of budgetCategories) {
    await prisma.budgetCategory.upsert({
      where: { code: category.code },
      update: category,
      create: category,
    });
  }

  // 4. Create Budget Periods
  console.log("📅 Creating budget periods...");
  const budgetPeriods = [];

  for (const village of createdVillages) {
    // Create budget periods for 2024 and 2025
    for (const year of [2024, 2025]) {
      const budgetPeriod = await prisma.budgetPeriod.upsert({
        where: {
          villageId_periodName: {
            villageId: village.id,
            periodName: `APBDes ${year}`,
          },
        },
        update: {},
        create: {
          villageId: village.id,
          periodName: `APBDes ${year}`,
          year: year,
          isActive: year === 2025, // 2025 is active
        },
      });
      budgetPeriods.push(budgetPeriod);
    }
  }

  // 5. Create Budget Items
  console.log("💰 Creating budget items...");

  // Sample budget items for the first village and active period
  const activeBudgetPeriod = budgetPeriods.find((bp) => bp.isActive);

  if (activeBudgetPeriod) {
    const sampleBudgetItems = [
      // Pendapatan
      {
        categoryCode: "4.1.1",
        description: "Penyewaan Aset Desa",
        budgetAmount: 15000000,
        realization: 12000000,
        orderNumber: 1,
      },
      {
        categoryCode: "4.1.2",
        description: "Tanah Kas Desa",
        budgetAmount: 25000000,
        realization: 25000000,
        orderNumber: 2,
      },
      {
        categoryCode: "4.2.1",
        description: "Dana Desa Tahun 2025",
        budgetAmount: 800000000,
        realization: 600000000,
        orderNumber: 3,
      },
      {
        categoryCode: "4.2.3",
        description: "Alokasi Dana Desa",
        budgetAmount: 300000000,
        realization: 250000000,
        orderNumber: 4,
      },
      {
        categoryCode: "4.2.4",
        description: "Bantuan Keuangan Provinsi",
        budgetAmount: 50000000,
        realization: 50000000,
        orderNumber: 5,
      },
      {
        categoryCode: "4.2.5",
        description: "Bantuan Keuangan Kabupaten",
        budgetAmount: 75000000,
        realization: 60000000,
        orderNumber: 6,
      },

      // Belanja Penyelenggaraan Pemerintahan
      {
        categoryCode: "5.1.1",
        description: "Belanja Penghasilan Tetap dan Tunjangan Kepala Desa",
        budgetAmount: 60000000,
        realization: 45000000,
        orderNumber: 7,
      },
      {
        categoryCode: "5.1.1",
        description: "Belanja Penghasilan Tetap dan Tunjangan Perangkat Desa",
        budgetAmount: 120000000,
        realization: 90000000,
        orderNumber: 8,
      },
      {
        categoryCode: "5.1.2",
        description: "Belanja Barang dan Jasa untuk Kebutuhan Kantor Desa",
        budgetAmount: 80000000,
        realization: 65000000,
        orderNumber: 9,
      },
      {
        categoryCode: "5.1.3",
        description: "Administrasi Kependudukan dan Pencatatan Sipil",
        budgetAmount: 15000000,
        realization: 12000000,
        orderNumber: 10,
      },

      // Belanja Pembangunan
      {
        categoryCode: "5.2.1",
        description: "Penyelenggaraan PAUD/TK/TPA/TKA/TPQ/Madrasah Non-Formal",
        budgetAmount: 20000000,
        realization: 15000000,
        orderNumber: 11,
      },
      {
        categoryCode: "5.2.2",
        description: "Penyelenggaraan Posyandu",
        budgetAmount: 25000000,
        realization: 20000000,
        orderNumber: 12,
      },
      {
        categoryCode: "5.2.3",
        description: "Pembangunan/Rehabilitasi/Peningkatan Jalan Lingkungan",
        budgetAmount: 200000000,
        realization: 150000000,
        orderNumber: 13,
      },
      {
        categoryCode: "5.2.3",
        description: "Pembangunan/Rehabilitasi/Peningkatan Jembatan",
        budgetAmount: 100000000,
        realization: 80000000,
        orderNumber: 14,
      },
      {
        categoryCode: "5.2.4",
        description:
          "Dukungan Pelaksanaan Program Pembangunan/Rehab Rumah Tidak Layak Huni",
        budgetAmount: 50000000,
        realization: 40000000,
        orderNumber: 15,
      },

      // Belanja Pembinaan Kemasyarakatan
      {
        categoryCode: "5.3.1",
        description:
          "Pembinaan Keamanan, Ketertiban dan Ketentraman Wilayah Desa",
        budgetAmount: 30000000,
        realization: 25000000,
        orderNumber: 16,
      },
      {
        categoryCode: "5.3.2",
        description: "Pembinaan Kerukunan Umat Beragama",
        budgetAmount: 15000000,
        realization: 12000000,
        orderNumber: 17,
      },
      {
        categoryCode: "5.3.3",
        description: "Pembinaan Karang Taruna",
        budgetAmount: 10000000,
        realization: 8000000,
        orderNumber: 18,
      },
      {
        categoryCode: "5.3.4",
        description: "Pembinaan Lembaga Kemasyarakatan",
        budgetAmount: 20000000,
        realization: 15000000,
        orderNumber: 19,
      },

      // Belanja Pemberdayaan Masyarakat
      {
        categoryCode: "5.4.1",
        description: "Pelatihan Usaha Perikanan",
        budgetAmount: 25000000,
        realization: 20000000,
        orderNumber: 20,
      },
      {
        categoryCode: "5.4.2",
        description: "Pelatihan Usaha Pertanian",
        budgetAmount: 30000000,
        realization: 25000000,
        orderNumber: 21,
      },
      {
        categoryCode: "5.4.3",
        description: "Peningkatan Kapasitas Aparatur Pemerintah Desa",
        budgetAmount: 15000000,
        realization: 12000000,
        orderNumber: 22,
      },
      {
        categoryCode: "5.4.4",
        description: "Pemberdayaan Perempuan",
        budgetAmount: 20000000,
        realization: 15000000,
        orderNumber: 23,
      },
      {
        categoryCode: "5.4.5",
        description: "Pelatihan Usaha Mikro, Kecil dan Menengah",
        budgetAmount: 35000000,
        realization: 30000000,
        orderNumber: 24,
      },

      // Belanja Penanggulangan Bencana
      {
        categoryCode: "5.5.1",
        description: "Kegiatan Tanggap Darurat Bencana",
        budgetAmount: 40000000,
        realization: 25000000,
        orderNumber: 25,
      },
      {
        categoryCode: "5.5.2",
        description: "Penanganan Keadaan Darurat Desa",
        budgetAmount: 20000000,
        realization: 10000000,
        orderNumber: 26,
      },
    ];

    for (const item of sampleBudgetItems) {
      const category = await prisma.budgetCategory.findUnique({
        where: { code: item.categoryCode },
      });

      if (category) {
        await prisma.budgetItem.create({
          data: {
            budgetPeriodId: activeBudgetPeriod.id,
            categoryId: category.id,
            orderNumber: item.orderNumber,
            description: item.description,
            budgetAmount: item.budgetAmount,
            realization: item.realization,
            notes: `Catatan untuk ${item.description}`,
          },
        });
      }
    }
  }

  // 6. Create Sample Comments
console.log("💬 Creating sample comments...");

await prisma.villageComment.createMany({
  data: [
    {
      text: "Terima kasih atas transparansi anggaran desa. Sangat membantu masyarakat untuk memahami penggunaan dana desa.",
      userId: userDemo.id,
      VillageSlug: 'bati-bati', // Added this line
    },
    {
      text: "Mohon penjelasan lebih detail mengenai realisasi anggaran untuk bidang pendidikan.",
      userId: userDemo.id,
      VillageSlug: 'bati-bati', // Added this line
    },
    {
      text: "Bagus sekali ada sistem seperti ini. Semoga bisa terus dipertahankan dan dikembangkan.",
      userId: userDemo.id,
      VillageSlug: 'bati-bati', // Added this line
    },
    {
      text: "Saran untuk pembangunan jalan di RT 03, sepertinya lebih mendesak daripada jembatan.",
      userId: userDemo.id,
      VillageSlug: "sungai-pinang", // Example for another village
    },
  ],
  skipDuplicates: true, // Optional: useful to prevent errors on re-running the seed
});

  console.log("✅ Seeding completed successfully!");
  console.log("\n📊 Summary:");
  console.log(`- Users: ${await prisma.user.count()}`);
  console.log(`- Villages: ${await prisma.village.count()}`);
  console.log(`- Budget Categories: ${await prisma.budgetCategory.count()}`);
  console.log(`- Budget Periods: ${await prisma.budgetPeriod.count()}`);
  console.log(`- Budget Items: ${await prisma.budgetItem.count()}`);
  console.log(`- Comments: ${await prisma.villageComment.count()}`);

  console.log("\n🔐 Login credentials:");
  console.log("Admin: admin@village.gov.id / password123");
  console.log("User: warga@village.gov.id / password123");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error("❌ Error during seeding:", e);
    await prisma.$disconnect();
    process.exit(1);
  });
