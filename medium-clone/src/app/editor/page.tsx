"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";

// Dynamic import for Jodit editor
const JoditEditor = dynamic(() => import("jodit-react"), { ssr: false });

export default function EditorPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  // Placeholder image upload (no Supabase)
  const handleImageUpload = async (files: FileList) => {
    const file = files[0];
    if (!file) return null;

    // For now we return a placeholder URL
    return "https://via.placeholder.com/600x400.png?text=Uploaded+Image";
  };

  const publishPost = async () => {
    setSaving(true);

    const res = await fetch("/api/posts", {
      method: "POST",
      body: JSON.stringify({ title, content }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    setSaving(false);

    if (!res.ok) {
      alert("Failed to publish post.");
      return;
    }

    alert("Post published successfully!");
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Create a Post</h1>

      <input
        className="w-full border p-3 rounded mb-4"
        placeholder="Post title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <JoditEditor
        value={content}
        onChange={(newContent) => setContent(newContent)}
        config={{
          height: 500,
          uploader: {
            insertImageAsBase64URI: false,
            upload: async (files) => {
              const url = await handleImageUpload(files);
              return { files: [{ url }] };
            },
          },
        }}
      />

      <div className="flex gap-4 mt-6">
        <button
          onClick={() => {
            localStorage.setItem("draft-title", title);
            localStorage.setItem("draft-content", content);
            alert("Draft saved locally!");
          }}
          className="px-4 py-2 border rounded"
        >
          Save Draft (Local)
        </button>

        <button
          onClick={publishPost}
          className="px-6 py-2 bg-green-600 text-white rounded"
        >
          {saving ? "Publishing..." : "Publish"}
        </button>
      </div>
    </div>
  );
}
