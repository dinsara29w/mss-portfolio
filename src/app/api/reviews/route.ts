import { NextResponse } from "next/server";
import connectMongo from "@/libs/mongodb";
import Review from "@/models/Review";

export async function GET() {
  try {
    await connectMongo();
    const reviews = await Review.find().sort({ order: 1, createdAt: -1 });
    return NextResponse.json(reviews);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await connectMongo();
    const data = await req.json();
    const review = await Review.create(data);
    return NextResponse.json(review, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create review" }, { status: 500 });
  }
}
