import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import jwt from "jsonwebtoken";
import slugify from "slugify";

export async function POST(req: Request) {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader) return NextResponse.json({ error: "No token provided" }, { status: 401 });

  const token = authHeader.split(" ")[1];
  if (!token) return NextResponse.json({ error: "Invalid token" }, { status: 401 });

  let decoded: any;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }

  const { title, content, draft } = await req.json();
  if (!title || !content) return NextResponse.json({ error: "Missing title or content" }, { status: 400 });

  const post = await prisma.post.create({
    data: {
      title,
      content,
      slug: slugify(title, { lower: true }),
      draft: draft ?? true,
      authorId: decoded.id,
    },
  });

  return NextResponse.json({ post });
}
export async function GET(req: Request) {
  const url = new URL(req.url);
  const slug = url.searchParams.get("slug");

  if (slug) {
    const post = await prisma.post.findFirst({
      where: { slug, deleted: false },
      include: { author: { select: { id: true, name: true, email: true } } },
    });
    return NextResponse.json({ post });
  }

  const posts = await prisma.post.findMany({
    where: { draft: false, deleted: false },
    include: { author: { select: { id: true, name: true, email: true } } },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ posts });
}
export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { title, content, draft } = await req.json();
  const postId = parseInt(params.id);

  const updated = await prisma.post.update({
    where: { id: postId },
    data: { title, content, draft },
  });

  return NextResponse.json({ post: updated });
}
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const postId = parseInt(params.id);

  const deleted = await prisma.post.update({
    where: { id: postId },
    data: { deleted: true },
  });

  return NextResponse.json({ post: deleted });
}
