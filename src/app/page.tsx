"use client";

import { useState } from "react";

export default function FashionCollectionConceptPage() {
  const [form, setForm] = useState({
    season: "",
    theme: "",
    targetMarket: "",
    silhouettePreferences: "",
    colorPreferences: "",
    priceTier: "",
  });
  const [result, setResult] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setResult(data.result || data.error || "An error occurred.");
    } catch {
      setResult("Failed to generate. Please try again.");
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      {/* Header */}
      <div className="border-b border-violet-500/20">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-violet-600 flex items-center justify-center">
              <span className="text-xl">👗</span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight">
              AI Fashion Collection <span className="text-violet-400">Concept & Mood Board</span>
            </h1>
          </div>
          <p className="text-gray-400 text-sm">Generate collection narratives, mood boards, and key pieces for fashion brands</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-violet-300 mb-1.5">Season</label>
            <select
              name="season"
              value={form.season}
              onChange={handleChange}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-violet-500 transition-colors"
            >
              <option value="">Select season...</option>
              <option>Spring/Summer 2025</option>
              <option>Fall/Winter 2024-2025</option>
              <option>Resort 2025</option>
              <option>Pre-Fall 2025</option>
              <option>Spring/Summer 2026</option>
              <option>Fall/Winter 2025-2026</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-violet-300 mb-1.5">Theme / Concept</label>
            <input
              name="theme"
              value={form.theme}
              onChange={handleChange}
              placeholder="e.g. Urban Nomad, Midnight Garden, Desert Bloom"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-violet-300 mb-1.5">Target Market</label>
            <input
              name="targetMarket"
              value={form.targetMarket}
              onChange={handleChange}
              placeholder="e.g. Women 25-40, luxury streetwear enthusiasts"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-violet-300 mb-1.5">Silhouette Preferences</label>
            <textarea
              name="silhouettePreferences"
              value={form.silhouettePreferences}
              onChange={handleChange}
              rows={2}
              placeholder="e.g. Oversized outerwear, structured blazers, fluid midi lengths"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-violet-300 mb-1.5">Color Preferences</label>
            <input
              name="colorPreferences"
              value={form.colorPreferences}
              onChange={handleChange}
              placeholder="e.g. Earth tones, jewel tones, monochrome"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-violet-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-violet-300 mb-1.5">Price Tier</label>
            <select
              name="priceTier"
              value={form.priceTier}
              onChange={handleChange}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-violet-500 transition-colors"
            >
              <option value="">Select price tier...</option>
              <option>Mass Market ($20-$100)</option>
              <option>Contemporary ($100-$300)</option>
              <option>Premium ($300-$800)</option>
              <option>Luxury ($800-$3000)</option>
              <option>Ultra-Luxury ($3000+)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-violet-600 to-violet-700 hover:from-violet-500 hover:to-violet-600 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 text-sm tracking-wide shadow-lg shadow-violet-900/30"
          >
            {loading ? "Generating Concept..." : "Generate Collection Concept"}
          </button>
        </form>

        {/* Output */}
        <div className="bg-gray-900/60 border border-gray-700 rounded-2xl p-6">
          {result ? (
            <div className="prose prose-invert prose-sm max-w-none">
              <pre className="whitespace-pre-wrap text-gray-300 text-sm leading-relaxed font-mono bg-transparent p-0 m-0">{result}</pre>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-96 text-gray-500">
              <div className="text-5xl mb-4 opacity-30">🎨</div>
              <p className="text-sm text-center">Your collection concept<br />will appear here</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
