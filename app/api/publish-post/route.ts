import { NextResponse } from 'next/server';
import matter from 'gray-matter';
import { ValidationError, getPayload } from 'payload';
import config from '@payload-config';

function toIsoDate(value: unknown): string | null {
  const date = new Date(value as string);
  return value && !Number.isNaN(date.getTime()) ? date.toISOString() : null;
}

/** Creates or updates a post from a Markdown document with frontmatter. */
export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    const secretToken = process.env.API_SECRET_TOKEN;

    if (!secretToken || authHeader !== `Bearer ${secretToken}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { markdownContent, slug, originalSlug } = await req.json();

    if (!markdownContent || !slug) {
      return NextResponse.json({ error: 'Markdown content and slug are required' }, { status: 400 });
    }

    const { data: meta, content } = matter(String(markdownContent));
    if (!meta.title || !content.trim()) {
      return NextResponse.json({ error: 'Frontmatter title and article body are required' }, { status: 400 });
    }

    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: 'posts',
      where: { slug: { equals: String(originalSlug || slug) } },
      depth: 0,
      limit: 1,
    });
    const existing = docs[0];
    const publishedAt = toIsoDate(meta.date) ?? existing?.publishedAt ?? new Date().toISOString();

    const data = {
      slug: String(slug),
      title: String(meta.title),
      content: content.trim(),
      publishedAt,
      tags: Array.isArray(meta.tags) ? meta.tags.map(String) : [],
      coverUrl: meta.cover_image ? String(meta.cover_image) : null,
      sourceUrl: meta.source_url ? String(meta.source_url) : null,
      _status: 'published' as const,
    };

    // For existing posts the collection hook records the update date.
    const post = existing
      ? await payload.update({ collection: 'posts', id: existing.id, data })
      : await payload.create({ collection: 'posts', data });

    return NextResponse.json({ success: true, slug: post.slug, method: 'cms', id: post.id });
  } catch (error: unknown) {
    if (error instanceof ValidationError) {
      return NextResponse.json({ error: error.message, details: error.data.errors }, { status: 400 });
    }
    console.error('Error publishing post:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
