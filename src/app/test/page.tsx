"use client";

import { useState } from "react";

export default function ChatComponent() {
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [streamingResponse, setStreamingResponse] = useState<string>("");

  const sendMessage = async (): Promise<void> => {
    if (!message.trim()) return;

    setLoading(true);
    setStreamingResponse("");

    try {
      const res = await fetch("/api/villages/AI", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: message,
          stream: true,
        }),
      });

      if (!res.ok) throw new Error("Failed to send message");

      const reader = res.body?.getReader();
      if (!reader) throw new Error("No reader available");

      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        accumulated += chunk;
        setStreamingResponse(accumulated);
      }
    } catch (error) {
      console.error("Error:", error);
      setStreamingResponse("Error: Failed to get response");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Chat with DeepSeek-R1</h1>

      <div className="space-y-4">
        <div>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask DeepSeek-R1 something..."
            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows={4}
          />
        </div>

        <div className="flex gap-2">

          <button
            onClick={() => sendMessage()}
            disabled={loading || !message.trim()}
            className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Streaming..." : "Send (Stream)"}
          </button>
        </div>

        {streamingResponse && (
          <div className="p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold mb-2">Streaming Response:</h3>
            <p className="whitespace-pre-wrap">{streamingResponse}</p>
          </div>
        )}
      </div>
    </div>
  );
}
