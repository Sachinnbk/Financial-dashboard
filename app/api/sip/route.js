export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const range = Number(searchParams.get('range') || 7);
  const labels = Array.from({length: range}, (_,i)=>`D${i+1}`);
  const bar = labels.map((_,i)=>Math.round(Math.random()*1000 + 200));
  const line = labels.map((_,i)=>Math.round(Math.random()*100 + 50));
  return new Response(JSON.stringify({ labels, bar, line }), { status: 200 });
}
