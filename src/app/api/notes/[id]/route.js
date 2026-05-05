import { connectDB } from "@/lib/mongodb";
import Note from "@/models/Note";

// 🔥 DELETE
export async function DELETE(req) {
  try {
    await connectDB();

    // ✅ Extract ID from URL (reliable fix)
    const url = new URL(req.url);
    const id = url.pathname.split("/").pop();

    console.log("DELETE API HIT:", id);

    if (!id) {
      return Response.json({ error: "ID is missing" }, { status: 400 });
    }

    const deleted = await Note.findByIdAndDelete(id);

    if (!deleted) {
      return Response.json({ error: "Note not found" }, { status: 404 });
    }

    return Response.json(
      { message: "Deleted successfully" },
      { status: 200 }
    );

  } catch (error) {
    console.error("DELETE ERROR:", error);
    return Response.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// 🔥 UPDATE
export async function PUT(req) {
  try {
    await connectDB();

    const url = new URL(req.url);
    const id = url.pathname.split("/").pop();

    const body = await req.json();

    const updated = await Note.findByIdAndUpdate(
      id,
      body,
      { new: true }
    );

    return Response.json(updated, { status: 200 });

  } catch (error) {
    console.error("PUT ERROR:", error);
    return Response.json(
      { error: "Update failed" },
      { status: 500 }
    );
  }
}