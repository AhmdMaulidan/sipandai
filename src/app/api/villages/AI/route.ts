// app/api/chat/route.ts (App Router - Recommended)

import { NextRequest } from "next/server";

// This is the main implementation for App Router
interface ChatRequest {
  message: string;
  stream?: boolean;
}

export async function POST(request: NextRequest) {
  try {
    const { message }: ChatRequest = await request.json();
    if (!message) {
      return Response.json({ error: "Message is required" }, { status: 400 });
    }
    const payload = {
      message: message,
    };

    const body = {
      model: "meta-llama/llama-3.3-8b-instruct:free",
      messages: [
        {
          role: "system",
          content: `Posisikan Dirimu sebagai Ahli Keuangan dan Buat Ringkasan keuangan untuk masyarakat desa dari data JSON berikut.
                    Hasilkan dalam format JSON yang valid dan HARUS memiliki struktur seperti ini:
                    {
                        "summary": "string",
                    }
                    Gunakan bahasa Indonesia untuk isinya. jangan ubah nama key apapun. dan jangan Tambahkan \`\`\`json.
                    `,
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
          Authorization: `Bearer ${process.env.Llama}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      if (response.status !== 429) break;

      await delay(3000);
      retries--;
    }

    if (!response?.ok) {
      throw new Error(`HTTP error: ${response?.status}`);
    }
    const result = await response.json();

    const content = result.choices?.[0]?.message?.content || "";

    let parsed;
    try {
      const cleaned = content.replace(/```json\s*|\s*```/g, "").trim();
      parsed = JSON.parse(cleaned);

      if (!parsed.summary) {
        throw new Error("Struktur JSON Tidak Lengkap");
      }
    } catch (error) {
      throw new Error(
        "Gagal Mengurai Response JSON dari LLM, Harap Di Coba Lagi!"
      );
    }

    return{
      summary : parsed.summary
    }
  } catch (error) {
    console.error("Error calling api:", error);
    return Response.json(
      { error: "Failed to get response from api" },
      { status: 500 }
    );
  }
}
