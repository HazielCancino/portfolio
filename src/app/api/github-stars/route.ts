export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const requestedRepo = searchParams.get('repo')?.trim();

  // Only allow fetching public repos owned by HazielCancino
  const repoSlug =
    requestedRepo && /^HazielCancino\/[A-Za-z0-9._-]+$/.test(requestedRepo)
      ? requestedRepo
      : 'HazielCancino/portfolio';

  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
  };

  if (process.env.GITHUB_TOKEN?.trim()) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${repoSlug}`, {
      headers,
      next: { revalidate: 3600 },
    });

    if (!res.ok) {
      return Response.json(
        { stars: 0, updatedAt: null, language: null },
        { status: 200 }
      );
    }

    const data = await res.json();
    return Response.json({
      stars: data.stargazers_count ?? 0,
      updatedAt: data.pushed_at ?? data.updated_at ?? null,
      language: data.language ?? null,
    });
  } catch {
    return Response.json(
      { stars: 0, updatedAt: null, language: null },
      { status: 200 }
    );
  }
}
