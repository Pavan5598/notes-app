import { connectDB } from "@/lib/mongodb";
import Note from "@/models/Note";

// GET all notes
export async function GET() {
  try {
    await connectDB();
    const notes = await Note.find().sort({ createdAt: -1 });
    return Response.json(notes, { status: 200 });
  } catch (error) {
    return Response.json(
      { error: "Failed to fetch notes" },
      { status: 500 }
    );
  }
}

// CREATE note
export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();

    if (!body.title || !body.content) {
      return Response.json(
        { error: "All fields required" },
        { status: 400 }
      );
    }

    const note = await Note.create(body);

    return Response.json(note, { status: 201 });

  } catch (error) {
    return Response.json(
      { error: "Failed to create note" },
      { status: 500 }
    );
  }
}