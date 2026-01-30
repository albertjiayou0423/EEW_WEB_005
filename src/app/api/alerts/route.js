export async function GET() {
  const WOLFX_SC_EEW = 'https://api.wolfx.jp/sc_eew.json';
  const WOLFX_JMA_EEW = 'https://api.wolfx.jp/jma_eew.json';

  try {
    const [scRes, jmaRes] = await Promise.all([
      fetch(WOLFX_SC_EEW, { next: { revalidate: 1 } }),
      fetch(WOLFX_JMA_EEW, { next: { revalidate: 1 } })
    ]);

    const scData = await scRes.json();
    const jmaData = await jmaRes.json();

    return Response.json({ sc: scData, jma: jmaData });
  } catch (error) {
    return Response.json({ error: 'Failed to fetch' }, { status: 500 });
  }
}
