import { NextResponse } from "next/server";
import connectMongo from "@/libs/mongodb";
import Project from "@/models/Project";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectMongo();
    const data = await req.json();
    const project = await Project.findByIdAndUpdate(params.id, data, { new: true });
    if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
    return NextResponse.json(project);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectMongo();
    const project = await Project.findByIdAndDelete(params.id);
    if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });
    return NextResponse.json({ message: "Project deleted" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
