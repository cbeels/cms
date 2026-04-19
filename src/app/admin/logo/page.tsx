"use client";

import { useState } from "react";

export default function AdminLogoPage() {
  const [style, setStyle] = useState("");
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  async function generate(save = false) {
    setLoading(true);
    setError(null);
    setSaved(false);

    try {
      const res = await fetch("/api/logo/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ style: style.trim() || undefined, save }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Generation failed");
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      if (imageUrl) URL.revokeObjectURL(imageUrl);
      setImageUrl(url);
      if (save) setSaved(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold text-stone-900 mb-2">Logo Generator</h1>
      <p className="text-stone-500 mb-8 text-sm">
        Generates a logo using OpenAI gpt-image-1. Requires{" "}
        <code className="bg-stone-100 px-1 rounded">OPENAI_API_KEY</code> in environment.
      </p>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-stone-700 mb-1">
            Custom prompt <span className="text-stone-400 font-normal">(leave blank for default)</span>
          </label>
          <textarea
            value={style}
            onChange={(e) => setStyle(e.target.value)}
            rows={3}
            placeholder="e.g. A minimalist coffee cup icon, flat design, dark brown..."
            className="w-full px-4 py-2.5 border border-stone-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#6f4e37] resize-none"
          />
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => generate(false)}
            disabled={loading}
            className="px-5 py-2.5 bg-[#6f4e37] text-white text-sm font-semibold rounded-lg hover:bg-[#3d2b1f] disabled:opacity-50 transition-colors"
          >
            {loading ? "Generating…" : "Generate"}
          </button>

          {imageUrl && (
            <button
              onClick={() => generate(true)}
              disabled={loading}
              className="px-5 py-2.5 border border-[#6f4e37] text-[#6f4e37] text-sm font-semibold rounded-lg hover:bg-stone-50 disabled:opacity-50 transition-colors"
            >
              Generate & Save to /public
            </button>
          )}

          {imageUrl && (
            <a
              href={imageUrl}
              download="logo.png"
              className="px-5 py-2.5 border border-stone-300 text-stone-700 text-sm font-semibold rounded-lg hover:bg-stone-50 transition-colors"
            >
              Download
            </a>
          )}
        </div>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">
            {error}
          </p>
        )}

        {saved && (
          <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-2">
            Saved to <code>public/logo-generated.png</code>
          </p>
        )}

        {imageUrl && (
          <div className="border border-stone-200 rounded-xl p-6 bg-stone-50 flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt="Generated logo" className="max-w-xs max-h-64 object-contain" />
          </div>
        )}
      </div>
    </div>
  );
}
