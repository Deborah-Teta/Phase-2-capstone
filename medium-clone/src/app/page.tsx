"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Post {
  id: number;
  title: string;
  content: string;
  slug: string;
  author: { name: string };
  tags: { name: string }[];
}

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [tags, setTags] = useState<string[]>([]);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchPosts = async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (selectedTag) params.append("tag", selectedTag);
    if (search) params.append("search", search);
    const res = await fetch(`/api/posts?${params.toString()}`);
    const data = await res.json();
    setPosts(data.posts);
    setLoading(false);
  };

  const fetchTags = async () => {
    const res = await fetch("/api/tags");
    const data = await res.json();
    setTags(data.tags.map((t: any) => t.name));
  };

  useEffect(() => {
    fetchTags();
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [selectedTag, search]);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Home Feed</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search posts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border p-2 rounded mb-4"
      />

      {/* Tags */}
      <div className="flex gap-2 mb-4 flex-wrap">
        <button
          className={`px-3 py-1 rounded ${!selectedTag ? "bg-blue-500 text-white" : "bg-gray-200"}`}
          onClick={() => setSelectedTag(null)}
        >
          All
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            className={`px-3 py-1 rounded ${selectedTag === tag ? "bg-blue-500 text-white" : "bg-gray-200"}`}
            onClick={() => setSelectedTag(tag)}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Posts */}
      {loading ? (
        <p>Loading posts...</p>
      ) : posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <div className="flex flex-col gap-4">
          {posts.map((post) => (
            <Link key={post.id} href={`/posts/${post.id}`} className="border p-4 rounded hover:shadow">
              <h2 className="text-xl font-bold">{post.title}</h2>
              <p className="text-gray-600">by {post.author.name}</p>
              <div className="flex gap-2 mt-2 flex-wrap">
                {post.tags.map((t) => (
                  <span key={t.name} className="bg-gray-200 px-2 py-0.5 rounded text-sm">
                    {t.name}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
