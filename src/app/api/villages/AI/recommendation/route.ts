import { prisma } from "@/lib/db";
import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const villageId = searchParams.get("villageId") ?? "";

    if (!villageId) {
      return Response.json(
        { error: "villageId is required" },
        { status: 400 }
      );
    }

    // Fetch all budget periods for this village to analyze trends
    const budgetPeriods = await prisma.budgetPeriod.findMany({
      where: { villageId },
      include: {
        budgetItems: {
          include: {
            mainCategory: true,
            subCategory: true,
          },
        },
      },
      orderBy: [{ year: "asc" }, { semester: "asc" }],
    });

    if (!budgetPeriods || budgetPeriods.length === 0) {
      return Response.json(
        { error: "Tidak ada data anggaran untuk desa ini" },
        { status: 404 }
      );
    }

    // Build a compact summary of historical budget data for the AI
    const historicalData = budgetPeriods.map((period) => {
      const categories: Record<string, { budget: number; realization: number }> = {};

      period.budgetItems.forEach((item) => {
        const catName = item.mainCategory?.name || "Lainnya";
        if (!categories[catName]) {
          categories[catName] = { budget: 0, realization: 0 };
        }
        categories[catName].budget += Number(item.budgetAmount);
        categories[catName].realization += Number(item.realization);
      });

      const totalBudget = Object.values(categories).reduce((s, c) => s + c.budget, 0);
      const totalRealization = Object.values(categories).reduce((s, c) => s + c.realization, 0);

      return {
        periode: period.periodName,
        tahun: period.year,
        semester: period.semester,
        totalAnggaran: totalBudget,
        totalRealisasi: totalRealization,
        persentaseRealisasi: totalBudget > 0 ? Math.round((totalRealization / totalBudget) * 100) : 0,
        kategori: Object.entries(categories).map(([name, data]) => ({
          nama: name,
          anggaran: data.budget,
          realisasi: data.realization,
          persentase: data.budget > 0 ? Math.round((data.realization / data.budget) * 100) : 0,
        })),
      };
    });

    // Fetch aspirations/complaints from citizens for this village
    const aspirations = await prisma.aspiration.findMany({
      where: { villageId },
      select: {
        title: true,
        recomendation: true,
        status: true,
        location: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      take: 50, // Limit to recent 50 aspirations
    });

    const aspirationData = aspirations.map((a) => ({
      judul: a.title,
      rekomendasi: a.recomendation,
      status: a.status,
      lokasi: a.location,
      tanggal: a.createdAt.toISOString().split("T")[0],
    }));

    // Also fetch recent laporan (citizen reports)
    const laporanList = await prisma.laporan.findMany({
      where: { villageId },
      select: {
        title: true,
        description: true,
        mainCategory: true,
        status: true,
        createdAt: true,
      },
      orderBy: { createdAt: "desc" },
      take: 30,
    });

    const laporanData = laporanList.map((l) => ({
      judul: l.title,
      deskripsi: l.description,
      kategori: l.mainCategory,
      status: l.status,
      tanggal: l.createdAt.toISOString().split("T")[0],
    }));

    const payload = {
      dataAnggaran: historicalData,
      aspirasiWarga: aspirationData,
      laporanMasyarakat: laporanData,
    };

    const body = {
      model: "deepseek/deepseek-chat-v3-0324",
      messages: [
        {
          role: "system",
          content: `Kamu adalah ahli perencanaan anggaran desa di Indonesia.
                    
Berdasarkan 3 sumber data yang diberikan, berikan REKOMENDASI ANGGARAN untuk periode berikutnya:

1. **Data Historis Anggaran** - data anggaran dan realisasi dari periode-periode sebelumnya
2. **Aspirasi Warga** - aspirasi dan keluhan yang disampaikan warga desa  
3. **Laporan Masyarakat** - laporan dugaan masalah anggaran dari masyarakat

Analisis yang harus dilakukan:
- Dari data anggaran: identifikasi tren realisasi per kategori (tinggi >80% = perlu dinaikkan, rendah <50% = evaluasi)
- Dari aspirasi warga: identifikasi kebutuhan masyarakat yang sering muncul dan sesuaikan rekomendasi anggaran agar menjawab aspirasi tersebut
- Dari laporan masyarakat: perhatikan masalah yang dilaporkan, pastikan rekomendasi mengatasi isu-isu tersebut
- Prioritaskan alokasi anggaran pada kategori yang paling banyak diminta oleh warga

Berikan output dalam format JSON valid:
{
  "rekomendasi": [
    {
      "kategori": "nama kategori",
      "anggaranSaatIni": angka,
      "rekomendasiAnggaran": angka,
      "perubahan": "naik/turun/tetap",
      "persentasePerubahan": angka,
      "alasan": "penjelasan singkat yang menyebutkan aspirasi warga terkait jika ada"
    }
  ],
  "ringkasan": "ringkasan singkat rekomendasi keseluruhan dalam 2-3 kalimat, sebutkan juga bahwa rekomendasi ini mempertimbangkan aspirasi warga"
}

Gunakan bahasa Indonesia. Jangan tambahkan \`\`\`json. Berikan angka rekomendasi yang realistis.`,
        },
        {
          role: "user",
          content: JSON.stringify(payload),
        },
      ],
    };

    const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));
    let retries = 3;
    let response: Response | undefined;

    while (retries > 0) {
      response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.Deepseek}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (response.status !== 429) break;
      await delay(3000);
      retries--;
    }

    if (!response?.ok) {
      const errorBody = await response?.text().catch(() => "Could not read response body");
      console.error("OpenRouter API error:", {
        status: response?.status,
        body: errorBody,
      });
      throw new Error(`OpenRouter API error (${response?.status})`);
    }

    const result = await response.json();
    const content = result.choices?.[0]?.message?.content || "";

    if (!content) {
      throw new Error("Empty response from AI model");
    }

    let parsed;
    try {
      const cleaned = content.replace(/```json\s*|\s*```/g, "").trim();
      parsed = JSON.parse(cleaned);

      if (!parsed.rekomendasi || !parsed.ringkasan) {
        throw new Error("Struktur JSON tidak lengkap");
      }
    } catch (parseError) {
      console.error("Failed to parse recommendation response:", content);
      throw new Error("Gagal mengurai response AI, coba lagi!");
    }

    return Response.json(parsed);
  } catch (error) {
    console.error("Error in AI recommendation:", error);
    const errorMessage = error instanceof Error ? error.message : "Gagal mendapatkan rekomendasi";
    return Response.json({ error: errorMessage }, { status: 500 });
  }
}
