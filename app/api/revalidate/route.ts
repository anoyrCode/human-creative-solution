import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function POST(request: Request) {
  const secret = process.env.DIRECTUS_WEBHOOK_SECRET;
  const authHeader = request.headers.get('authorization');

  if (secret && authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { collection } = await request.json();

    switch (collection) {
      case 'services':
        revalidatePath('/services');
        revalidatePath('/services/[slug]', 'page');
        revalidatePath('/');
        break;
      case 'news':
        revalidatePath('/news');
        revalidatePath('/news/[slug]', 'page');
        break;
      case 'jobs':
        revalidatePath('/jobs');
        revalidatePath('/jobs/[slug]', 'page');
        break;
      case 'partners':
        revalidatePath('/');
        revalidatePath('/about');
        break;
      default:
        revalidatePath('/');
    }

    return NextResponse.json({ revalidated: true, collection });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
