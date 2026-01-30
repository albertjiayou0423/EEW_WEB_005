export async function GET() {
  const WOLFX_CENC_LIST = 'https://api.wolfx.jp/cenc_eqlist.json';
  try {
    const response = await fetch(WOLFX_CENC_LIST, { next: { revalidate: 10 } });
    const data = await response.json();
    return Response.json(data);
  } catch (error) {
    return Response.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
