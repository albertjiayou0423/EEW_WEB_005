export async function GET() {
  const WEATHER_API = 'https://wttr.in/?format=j1';
  try {
    const response = await fetch(WEATHER_API, { next: { revalidate: 3600 } });
    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
