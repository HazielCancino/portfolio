export async function GET() {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
  };

  if (process.env.GITHUB_TOKEN?.trim()) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN.trim()}`;
  }

  try {
    const res = await fetch(
      'https://api.github.com/repos/HazielCancino/portfolio',
      {
        headers,
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) {
      return Response.json({ stars: 0 }, { status: 200 });
    }

    const data = await res.json();
    return Response.json({ stars: data.stargazers_count ?? 0 });
  } catch {
    return Response.json({ stars: 0 }, { status: 200 });
  }
}
