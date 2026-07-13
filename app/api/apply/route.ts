import { NextResponse } from 'next/server';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const job_id = formData.get('job_id') as string | null;
    const name = formData.get('name') as string | null;
    const email = formData.get('email') as string | null;
    const phone = formData.get('phone') as string | null;
    const cover_letter = formData.get('cover_letter') as string | null;
    const cvEntry = formData.get('cv_file');
    const cvFile = cvEntry instanceof File && cvEntry.size > 0 ? cvEntry : null;

    // Required field validation
    const emailValid = !!email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!job_id || !name || name.length < 2 || !emailValid || !cover_letter || cover_letter.length < 20) {
      return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
    }

    // CV file validation (if provided)
    if (cvFile) {
      if (cvFile.type !== 'application/pdf') {
        return NextResponse.json({ error: 'CV must be a PDF file' }, { status: 400 });
      }
      if (cvFile.size > MAX_FILE_SIZE) {
        return NextResponse.json({ error: 'CV must be smaller than 5 MB' }, { status: 400 });
      }
    }

    // Attempt Directus submission if configured
    const directusUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL;
    const token = process.env.DIRECTUS_ADMIN_TOKEN;

    if (directusUrl && token) {
      try {
        let cv_file_id: string | null = null;

        // Upload CV to Directus assets
        if (cvFile) {
          const uploadBody = new FormData();
          uploadBody.append('file', cvFile, cvFile.name);
          const uploadRes = await fetch(`${directusUrl}/files`, {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
            body: uploadBody,
          });
          if (uploadRes.ok) {
            const json = await uploadRes.json();
            cv_file_id = json.data?.id ?? null;
          }
        }

        // Create job_applications record
        const res = await fetch(`${directusUrl}/items/job_applications`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            job_id,
            name,
            email,
            phone: phone || null,
            cover_letter,
            cv_file: cv_file_id,
            applied_at: new Date().toISOString(),
          }),
        });
        if (!res.ok) {
          console.error('Directus rejected job_applications write:', res.status, await res.text());
        }
      } catch {
        // Directus not reachable — submission accepted, not persisted
      }
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
