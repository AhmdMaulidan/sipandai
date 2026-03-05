import { prisma } from "@/lib/db";
import { NextRequest } from "next/server";

interface ChatRequest {
  message: string;
}

interface BudgetItem {
  id: string;
  budgetPeriodId: string;
  mainCategoryId: string;
  subCategoryId: string;
  orderNumber: number;
  actionCode: string | null;
  itemCode: string;
  description: string;
  budgetAmount: number;
  realization: number;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
  mainCategory: {
    id: string;
    name: string;
    code: string;
  };
  subCategory: {
    id: string;
    name: string;
    code: string;
  };
}

interface BudgetData {
  id: string;
  villageId: string;
  periodName: string;
  year: number;
  month: number | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  budgetItems: BudgetItem[];
}

function filterBudgetData(data: BudgetData | null) {
  if (!data) return null;

  const activeItems = data.budgetItems.filter(
    (item) => Number(item.budgetAmount) > 0 || Number(item.realization) > 0
  );

  const groupedByCategory = activeItems.reduce((acc, item) => {
    const categoryName = item.mainCategory?.name || "Unknown Category";
    const subCategoryName = item.subCategory?.name || "Unknown Subcategory";
    const budget = Number(item.budgetAmount);
    const real = Number(item.realization);

    if (!acc[categoryName]) {
      acc[categoryName] = {};
    }

    if (!acc[categoryName][subCategoryName]) {
      acc[categoryName][subCategoryName] = [];
    }

    acc[categoryName][subCategoryName].push({
      itemCode: item.itemCode,
      description: item.description,
      budgetAmount: budget,
      realization: real,
      realizationPercentage:
        budget > 0 ? Math.round((real / budget) * 100) : 0,
      notes: item.notes,
    });

    return acc;
  }, {} as Record<string, Record<string, any[]>>);

  const totalBudget = activeItems.reduce(
    (sum, item) => sum + Number(item.budgetAmount),
    0
  );
  const totalRealization = activeItems.reduce(
    (sum, item) => sum + Number(item.realization),
    0
  );
  const overallRealizationPercentage =
    totalBudget > 0 ? Math.round((totalRealization / totalBudget) * 100) : 0;

  const summary = {
    periodName: data.periodName,
    year: data.year,
    month: data.month,
    totalBudgetItems: activeItems.length,
    totalBudget: totalBudget,
    totalRealization: totalRealization,
    overallRealizationPercentage: overallRealizationPercentage,
    categoriesCount: Object.keys(groupedByCategory).length,
  };

  return {
    summary,
    groupedByCategory,
    activeItems: activeItems.map((item) => {
      const budget = Number(item.budgetAmount);
      const real = Number(item.realization);
      return {
        itemCode: item.itemCode,
        description: item.description,
        budgetAmount: budget,
        realization: real,
        realizationPercentage:
          budget > 0 ? Math.round((real / budget) * 100) : 0,
        notes: item.notes,
        mainCategory: item.mainCategory?.name || "Unknown",
        subCategory: item.subCategory?.name || "Unknown",
      };
    }),
  };
}

export async function POST(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const village = searchParams.get("village") ?? "";
    const role = searchParams.get("role") ?? "masyarakat";

    if (!village) {
      return Response.json(
        { error: "village ID is required" },
        { status: 400 }
      );
    }

    const data: any = await prisma.budgetPeriod.findFirst({
      where: {
        id: village,
      },
      include: {
        budgetItems: {
          include: {
            mainCategory: true,
            subCategory: true,
          },
        },
      },
    });

    if (!data) {
      return Response.json(
        { error: "village budget data not found" },
        { status: 404 }
      );
    }
    const filteredData = filterBudgetData(data);

    const { message }: ChatRequest = await request.json();
    if (!message) {
      return Response.json({ error: "Message is required" }, { status: 400 });
    }

    const payload = {
      message: message,
      budgetData: filteredData,
    };

    const body = {
      model: "deepseek/deepseek-chat-v3-0324",
      messages: [
        {
          role: "system",
          content: `Posisikan Dirimu sebagai Ahli Keuangan dan Buat Ringkasan keuangan untuk ${role} desa dari data JSON berikut.
                    Data yang diberikan sudah difilter dan hanya menampilkan item anggaran yang aktif (memiliki anggaran atau realisasi > 0).
                    
                    Analisis data berikut:
                    - Ringkasan umum kondisi keuangan desa
                    - Persentase realisasi anggaran secara keseluruhan
                    - Kategori anggaran dengan realisasi tertinggi dan terendah
                    - Rekomendasi untuk pengelolaan keuangan yang lebih baik

                    Hasilkan dalam format JSON yang valid dan HARUS memiliki struktur seperti ini:
                    {
                        "summary": "string ringkasan lengkap dalam bahasa Indonesia"
                    }
                    
                    Gunakan bahasa Indonesia yang mudah dipahami masyarakat desa. 
                    Jangan ubah nama key apapun dan jangan tambahkan \`\`\`json.`,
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
        statusText: response?.statusText,
        body: errorBody,
      });
      throw new Error(`OpenRouter API error (${response?.status}): ${errorBody}`);
    }

    const result = await response.json();
    const content = result.choices?.[0]?.message?.content || "";

    if (!content) {
      console.error("Empty content from OpenRouter. Full result:", JSON.stringify(result));
      throw new Error("Empty response from AI model");
    }

    let parsed;
    try {
      const cleaned = content.replace(/```json\s*|\s*```/g, "").trim();
      parsed = JSON.parse(cleaned);

      if (!parsed.summary) {
        throw new Error("Struktur JSON Tidak Lengkap");
      }
    } catch (parseError) {
      console.error("Failed to parse LLM response:", content);
      throw new Error(
        "Gagal Mengurai Response JSON dari LLM, Harap Di Coba Lagi!"
      );
    }

    return Response.json({
      summary: parsed.summary,
      budgetData: filteredData,
    });
  } catch (error) {
    console.error("Error calling api:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to get response from api";
    return Response.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
