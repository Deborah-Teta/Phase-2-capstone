import prisma from "@/lib/prisma";

interface PostPageProps {
  params: { id: string };
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await prisma.post.findUnique({
    where: { id: parseInt(params.id) },
    include: { author: true, tags: true },
  });

  if (!post) return <p>Post not found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-gray-600 mb-4">by {post.author.name}</p>
      <div className="flex gap-2 mb-4 flex-wrap">
        {post.tags.map((t) => (
          <span key={t.name} className="bg-gray-200 px-2 py-0.5 rounded text-sm">
            {t.name}
          </span>
        ))}
      </div>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
    </div>
  );
}
