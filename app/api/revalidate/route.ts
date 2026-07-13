import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

function revalidateBothLocales(path: string, type?: 'page') {
  if (type) {
    revalidatePath(path, type);
    revalidatePath(`/en${path}`, type);
  } else {
    revalidatePath(path);
    revalidatePath(`/en${path}`);
  }
}

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  const authHeader = request.headers.get('authorization');

  if (secret && authHeader !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { collection } = await request.json();

    switch (collection) {
      case 'services':
        revalidateBothLocales('/services');
        revalidateBothLocales('/services/[slug]', 'page');
        revalidateBothLocales('/');
        break;
      case 'news':
        revalidateBothLocales('/news');
        revalidateBothLocales('/news/[slug]', 'page');
        break;
      case 'jobs':
        revalidateBothLocales('/jobs');
        revalidateBothLocales('/jobs/[slug]', 'page');
        break;
      case 'partners':
        revalidateBothLocales('/');
        revalidateBothLocales('/about');
        break;
      default:
        revalidateBothLocales('/');
    }

    return NextResponse.json({ revalidated: true, collection });
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
  }
}
