export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const range = searchParams.get('range') || '7';
  // create random-ish bubble points
  const ds = [];
  for(let i=0;i<8;i++){
    ds.push({
      x: Math.random()*100,
      y: Math.random()*100,
      r: Math.random()*20+5,
      backgroundColor: 'rgba(60, 120, 216, 0.5)'
    });
  }
  return new Response(JSON.stringify({ datasets: [{label:'Clients', data: ds}] }), { status:200 });
}
