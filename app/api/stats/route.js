export async function GET(req) {
  const data = { stats: [1,2,3] };
  return new Response(JSON.stringify(data), { status: 200 });
}
