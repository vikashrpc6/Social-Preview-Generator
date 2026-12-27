
"use client";

import { useState } from "react";

export default function PreviewGenerator() {
  const [title, setTitle] = useState("Build Something Amazing");
  const [description, setDescription] = useState(
    "Create beautiful social media previews for your website."
  );
  const [author, setAuthor] = useState("My Brand");
  const [color, setColor] = useState("#6366f1");
  const [website, setWebsite] = useState("www.yourwebsite.comq");
  const params = new URLSearchParams({
    title,
    description,
    author,
    color,
    website,
  });

  const previewUrl = `/api/og?${params.toString()}`;

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6 md:p-12">
      <div className="max-w-6xl mx-auto">

        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            Social Preview Generator
          </h1>
          <p className="text-slate-400 mt-2">
            Create dynamic Open Graph images for your website.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Editor */}
          <div className="space-y-5">

            <div>
              <label className="block mb-2 text-sm">
                Brand Name
              </label>
              <input
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm">
                Title
              </label>
              <textarea
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 outline-none"
                rows={3}
              />
            </div>

            <div>
              <label className="block mb-2 text-sm">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 outline-none"
                rows={4}
              />
            </div>

            <div>
              <label className="block mb-2 text-sm">
                Website URL
              </label>
              <input
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="w-full p-3 rounded-lg bg-slate-900 border border-slate-700 outline-none"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm">
                Theme Color
              </label>

              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full h-12 rounded-lg cursor-pointer"
              />
            </div>

            <a
              href={previewUrl}
              download="social-preview.png"
              target="_blank"
              rel="noreferrer"
              className="block text-center bg-indigo-600 hover:bg-indigo-500 p-3 rounded-lg font-semibold transition"
            >
              Download OG Image
            </a>

            <button
              onClick={() => navigator.clipboard.writeText(
                `${window.location.origin}${previewUrl}`
              )}
              className="w-full bg-slate-800 hover:bg-slate-700 p-3 rounded-lg"
            >
              Copy Image URL
            </button>

          </div>

          {/* Live Preview */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              Live Preview
            </h2>

            <div className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
              <img
                key={previewUrl}
                src={previewUrl}
                alt="Social preview"
                className="w-full aspect-[1200/630] object-cover"
              />

              <div className="p-4">
                <p className="text-xs text-slate-500 uppercase">
                  Social Media Preview
                </p>
                <h3 className="font-bold mt-2">
                  {title}
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  {description}
                </p>
              </div>
              </div>
            </div>
          </div>
        </div>
    </main>
  );
}
