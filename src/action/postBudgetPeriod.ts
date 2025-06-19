"use server";

import { prisma } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function postBudgetPeriod({
  periodName,
  year,
  month,
  villageSlug,
}: {
  periodName: string;
  villageSlug: string;
  year: number;
  month: number;
}) {
  try {
    const budgetPeriod = await prisma.budgetPeriod.create({
      data: {
        periodName,
        year,
        month,
        budgetItems: {
          create: [],
        },
        village: {
          connect: {
            slug: villageSlug,
          },
        },
      },
    });
    console.log(`✅ Created budget period for ${villageSlug} - ${periodName} ${year}-${month}`);
      const mainCategories = await prisma.mainCategory.findMany();
    const mainCategoryMap = new Map(mainCategories.map((cat) => [cat.code, cat.id]));
    const subCategories = await prisma.subCategory.findMany();  
    const subCategoryMap = new Map(subCategories.map((cat) => [cat.code, cat.id]));
     const budgetTemplateItems = [
      { orderNumber: 2, subCategoryCode: "1.1", itemCode: "1.1.1", description: "Hasil Usaha" },
      { orderNumber: 3, subCategoryCode: "1.1", itemCode: "1.1.2", description: "Hasil Aset" },
      { orderNumber: 4, subCategoryCode: "1.1", itemCode: "1.1.3", description: "Swadaya, Partisipasi dan Gotong Royong" },
      { orderNumber: 5, subCategoryCode: "1.1", itemCode: "1.1.4", description: "Lain-lain Pendapatan Asli Desa" },
      { orderNumber: 7, subCategoryCode: "1.2", itemCode: "1.2.1", description: "Dana Desa" },
      { orderNumber: 8, subCategoryCode: "1.2", itemCode: "1.2.2", description: "Bagian dari Hasil Pajak dan Retribusi Daerah Kabupaten/Kota" },
      { orderNumber: 9, subCategoryCode: "1.2", itemCode: "1.2.3", description: "Alokasi Dana Desa" },
      { orderNumber: 10, subCategoryCode: "1.2", itemCode: "1.2.4", description: "Bantuan Keuangan Provinsi" },
      { orderNumber: 11, subCategoryCode: "1.2", itemCode: "1.2.5", description: "Bantuan Keuangan APBD Kabupaten/Kota" },
      { orderNumber: 13, subCategoryCode: "1.3", itemCode: "1.3.1", description: "Penerimaan dari Hasil Kerjasama antar Desa" },
      { orderNumber: 14, subCategoryCode: "1.3", itemCode: "1.3.2", description: "Penerimaan dari Hasil Kerjasama Desa dengan Pihak Ketiga" },
      { orderNumber: 15, subCategoryCode: "1.3", itemCode: "1.3.3", description: "Penerimaan dari Bantuan Perusahaan yang berlokasi di Desa" },
      { orderNumber: 16, subCategoryCode: "1.3", itemCode: "1.3.4", description: "Hibah dan sumbangan dari Pihak ketiga" },
      { orderNumber: 17, subCategoryCode: "1.3", itemCode: "1.3.5", description: "Koreksi kesalahan Belanja Tahun-Tahun Sebelumnya" },
      { orderNumber: 18, subCategoryCode: "1.3", itemCode: "1.3.6", description: "Bunga Bank" },
      { orderNumber: 19, subCategoryCode: "1.3", itemCode: "1.3.9", description: "Lain-lain Pendapatan Desa yang Sah" },
      // --- BELANJA ---
      { orderNumber: 22, subCategoryCode: "2.1", itemCode: "2.1.1", description: "Penyelenggaraan Belanja Siltap, Tunjangan dan Operasional Pemerintahan Desa" },
      { orderNumber: 23, subCategoryCode: "2.1", itemCode: "2.1.2", description: "Administrasi Kependudukan, Pencatatan Sipil, Statistik dan Kearsipan" },
      { orderNumber: 24, subCategoryCode: "2.1", itemCode: "2.1.3", description: "Tata Praja Pemerintahan, Perencanaan, Keuangan dan Pelaporan" },
      { orderNumber: 25, subCategoryCode: "2.1", itemCode: "2.1.4", description: "Pertanahan" },
      { orderNumber: 27, subCategoryCode: "2.2", itemCode: "2.2.1", description: "Sub Bidang Pendidikan" },
      { orderNumber: 28, subCategoryCode: "2.2", itemCode: "2.2.2", description: "Sub Bidang Kesehatan" },
      { orderNumber: 29, subCategoryCode: "2.2", itemCode: "2.2.3", description: "Sub Bidang Pekerjaan Umum dan Penataan Ruang" },
      { orderNumber: 30, subCategoryCode: "2.2", itemCode: "2.2.4", description: "Sub Bidang Kawasan Permukiman" },
      { orderNumber: 31, subCategoryCode: "2.2", itemCode: "2.2.5", description: "Sub Bidang Kehutanan dan Lingkungan Hidup" },
      { orderNumber: 32, subCategoryCode: "2.2", itemCode: "2.2.6", description: "Sub Bidang Perhubungan, Komunikasi dan Informatika" },
      { orderNumber: 33, subCategoryCode: "2.2", itemCode: "2.2.7", description: "Sub Bidang Energi dan Sumber Daya Mineral" },
      { orderNumber: 34, subCategoryCode: "2.2", itemCode: "2.2.8", description: "Sub Bidang Pariwisata" },
      { orderNumber: 36, subCategoryCode: "2.3", itemCode: "2.3.1", description: "Sub Bidang Ketenteraman, Ketertiban Umum, dan Pelindungan Masyarakat" },
      { orderNumber: 37, subCategoryCode: "2.3", itemCode: "2.3.2", description: "Kebudayaan dan Keagamaan" },
      { orderNumber: 38, subCategoryCode: "2.3", itemCode: "2.3.3", description: "Kepemudaan dan Olah Raga" },
      { orderNumber: 39, subCategoryCode: "2.3", itemCode: "2.3.4", description: "Kelembagaan Masyarakat" },
      { orderNumber: 41, subCategoryCode: "2.4", itemCode: "2.4.1", description: "Sub Bidang Kelautan dan Perikanan" },
      { orderNumber: 42, subCategoryCode: "2.4", itemCode: "2.4.2", description: "Sub Bidang Pertanian dan Peternakan" },
      { orderNumber: 43, subCategoryCode: "2.4", itemCode: "2.4.3", description: "Peningkatan Kapasitas Aparatur Desa" },
      { orderNumber: 44, subCategoryCode: "2.4", itemCode: "2.4.4", description: "Pemberdayaan Perempuan, Perlindungan Anak dan Keluarga" },
      { orderNumber: 45, subCategoryCode: "2.4", itemCode: "2.4.5", description: "Koperasi, Usaha Mikro Kecil dan Menengah (UMKM)" },
      { orderNumber: 46, subCategoryCode: "2.4", itemCode: "2.4.6", description: "Dukungan Penanaman Modal" },
      { orderNumber: 47, subCategoryCode: "2.4", itemCode: "2.4.7", description: "Perdagangan dan Perindustrian" },
      { orderNumber: 49, subCategoryCode: "2.5", itemCode: "2.5.1", description: "Penanggulangan Bencana" },
      { orderNumber: 50, subCategoryCode: "2.5", itemCode: "2.5.2", description: "Keadaan Darurat" },
      { orderNumber: 51, subCategoryCode: "2.5", itemCode: "2.5.3", description: "Mendesak" },
      // --- PEMBIAYAAN ---
      { orderNumber: 54, subCategoryCode: "3.1", itemCode: "3.1.1", description: "SILPA Tahun Sebelumnya" },
      { orderNumber: 55, subCategoryCode: "3.1", itemCode: "3.1.2", description: "Pencairan Dana Cadangan" },
      { orderNumber: 56, subCategoryCode: "3.1", itemCode: "3.1.3", description: "Hasil Penjualan Kekayaan Desa yang Dipisahkan" },
      { orderNumber: 57, subCategoryCode: "3.1", itemCode: "3.1.4", description: "Penerimaan Pinjaman/Utang Lainnya" },
      { orderNumber: 59, subCategoryCode: "3.2", itemCode: "3.2.1", description: "Pembentukan Dana Cadangan" },
      { orderNumber: 60, subCategoryCode: "3.2", itemCode: "3.2.2", description: "Penyertaan Modal Desa" },
      { orderNumber: 61, subCategoryCode: "3.2", itemCode: "3.2.3", description: "Pembayaran Utang Pokok" },
    ];

    for (const item of budgetTemplateItems) {
      if (!item.subCategoryCode) {
        continue;
      }

      const mainCategoryCode = item.subCategoryCode.split('.')[0];
      const mainCategoryId = mainCategoryMap.get(mainCategoryCode);
      const subCategoryId = subCategoryMap.get(item.subCategoryCode);

      if (mainCategoryId && subCategoryId) {
        const budgetAmount = 0;
        const realizationPercentage = 0.4 + Math.random() * 0.3;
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
            notes: budgetAmount > 0 ? `Realisasi sampai Juni 2025: ${Math.round(realizationPercentage * 100)}%` : "",
          },
        });
      }
    }
    console.log(`✅ Created budget items for ${villageSlug} - ${periodName} ${year}-${month}`);
    revalidatePath(`/village/${villageSlug}`);

    return { success: true };
  } catch (err) {
    console.error(err);
    return { success: false, message: "Gagal menambahkan komentar." };
  }
}
