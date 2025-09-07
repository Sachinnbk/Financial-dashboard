export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const range = Number(searchParams.get('range') || 30);
  const labels = Array.from({length: 6}, (_,i)=>`M${i+1}`);
  const datasets = [
    { label: 'MIS A', data: labels.map(()=>Math.round(Math.random()*1000 + 200)), fill:false },
    { label: 'MIS B', data: labels.map(()=>Math.round(Math.random()*800 + 100)), fill:false }
  ];
  return new Response(JSON.stringify({ labels, datasets }), { status:200 });
}
