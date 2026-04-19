"use client";
import { useState } from "react";

export default function JokeGeneratorPage() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true); setResult("");
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt: input }) });
      const data = await res.json();
      setResult(data.result || data.error || "No result");
    } catch { setResult("Error generating content."); } finally { setLoading(false); }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white flex flex-col items-center justify-center p-8">
      <div className="w-full max-w-2xl">
        <h1 className="text-4xl font-bold text-yellow-400 mb-2 text-center">😂 AI Joke & Pun Generator for Creators</h1>
        <p className="text-gray-400 mb-6 text-center">Enter a topic or theme for original comedy content</p>
        <textarea className="w-full bg-gray-800 border border-yellow-500/30 rounded-xl p-4 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 transition-colors resize-none" rows={5} placeholder="Enter a topic... (e.g., Working from home, coding bugs, coffee addiction, developer life)" value={input} onChange={(e) => setInput(e.target.value)} />
        <button onClick={handleGenerate} disabled={loading || !input.trim()} className="mt-4 w-full bg-yellow-600 hover:bg-yellow-500 disabled:bg-gray-700 disabled:text-gray-500 text-black font-semibold py-3 rounded-xl transition-colors">{loading ? "Composing..." : "Generate Jokes & Puns"}</button>
        {result && <div className="mt-6 bg-gray-800/60 border border-yellow-500/20 rounded-xl p-5"><h3 className="text-yellow-400 font-semibold mb-3">Comedy Gold</h3><pre className="whitespace-pre-wrap text-gray-200 text-sm font-mono">{result}</pre></div>}
      </div>
    </main>
  );
}
