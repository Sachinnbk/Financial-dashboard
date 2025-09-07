export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const range = searchParams.get('range') || '7';
  // simplified mock data
  const data = {
    range,
    aum: "₹1,23,45,678",
    aumDelta: "+2.3%",
    sip: "₹12,34,567",
    sipDelta: "+1.2%",
    purchases: "1,234",
    purchasesDelta: "+3%",
    redemptions: "234",
    redemptionsDelta: "-1%",
    rejected: "12",
    rejectedDelta: "-0.5%",
    newSip: "98",
    newSipDelta: "+4%"
  };
  return new Response(JSON.stringify(data), { status: 200 });
}
