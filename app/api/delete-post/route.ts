import { NextResponse } from 'next/server';
import { getPayload } from 'payload';
import config from '@payload-config';

export async function DELETE(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    const secretToken = process.env.API_SECRET_TOKEN;

    if (!secretToken || authHeader !== `Bearer ${secretToken}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { slug } = await req.json();

    if (!slug || typeof slug !== 'string') {
      return NextResponse.json({ error: 'Slug is required' }, { status: 400 });
    }

    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: 'posts',
      where: { slug: { equals: slug } },
      depth: 0,
      limit: 1,
    });
    if (!docs[0]) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    await payload.delete({ collection: 'posts', id: docs[0].id });
    return NextResponse.json({ success: true, message: `Deleted ${slug}` });
  } catch (error: unknown) {
    console.error('Error deleting post:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
