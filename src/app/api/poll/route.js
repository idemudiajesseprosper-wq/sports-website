import { NextResponse } from "next/server";
import { connectMongoDB } from "../../../../lib/connect";
import Vote from "@models/Vote";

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
    console.error(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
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
    const counts = votes.reduce((acc, v) => {
      acc[v.option] = (acc[v.option] || 0) + 1;
      return acc;
    }, {});

    const total = votes.length || 0;

    // Calculate percentages
    const results = Object.entries(counts).map(([option, count]) => ({
  option,
  count,
  percentage: total === 0 ? 0 : ((count / total) * 100).toFixed(1),
}));


    return NextResponse.json({ results, total });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch results" }, { status: 500 });
  }
}
