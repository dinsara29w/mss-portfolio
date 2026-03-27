import { NextResponse } from "next/server";
import connectMongo from "@/libs/mongodb";
import Review from "@/models/Review";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectMongo();
    const data = await req.json();
    const review = await Review.findByIdAndUpdate(params.id, data, { new: true });
    if (!review) return NextResponse.json({ error: "Review not found" }, { status: 404 });
    return NextResponse.json(review);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update review" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectMongo();
    const review = await Review.findByIdAndDelete(params.id);
    if (!review) return NextResponse.json({ error: "Review not found" }, { status: 404 });
    return NextResponse.json({ message: "Review deleted" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete review" }, { status: 500 });
  }
}
