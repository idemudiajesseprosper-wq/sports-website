import { NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/connect";
import Vote from "../../../../models/Vote";

// ✅ POST — record a vote
export async function POST(req) {
  try {
    await connectMongoDB();

    const { option, userId } = await req.json();

    if (!option || !userId) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const existing = await Vote.findOne({ userId });
    if (existing) {
      return NextResponse.json({ error: "Already voted" }, { status: 400 });
    }

    const vote = new Vote({ option, userId });
    await vote.save();

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Poll API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ✅ GET — fetch results
export async function GET() {
  try {
    await connectMongoDB();
    const votes = await Vote.find();

    if (!votes.length) {
      return NextResponse.json({ results: [] });
    }

    // Count votes by option
    const counts = votes.reduce((acc, { option }) => {
      acc[option] = (acc[option] || 0) + 1;
      return acc;
    }, {});

    const total = votes.length || 0;

    // ✅ Calculate percentages and return array
    const results = Object.entries(counts).map(([option, count]) => ({
      option,
      count,
      percentage: total === 0 ? 0 : ((count / total) * 100).toFixed(1),
    }));

    // ✅ FIXED: return the array, not the object
    return NextResponse.json({ results });
  } catch (error) {
    console.error("Poll GET Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
