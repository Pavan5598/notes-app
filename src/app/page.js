"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editId, setEditId] = useState(null);

  const fetchNotes = async () => {
    const res = await fetch("/api/notes");
    const data = await res.json();
    setNotes(data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const addNote = async () => {
    if (!title || !content) return;

    try {
      if (editId) {
        await fetch(`/api/notes/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, content }),
        });
        setEditId(null);
      } else {
        await fetch("/api/notes", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ title, content }),
        });
      }

      setTitle("");
      setContent("");
      await fetchNotes();

    } catch (err) {
      console.error("Error saving note:", err);
    }
  };

  const deleteNote = async (id) => {
    if (!confirm("Delete this note?")) return;

    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });

      const data = await res.json();
      console.log("Delete response:", data);

      if (!res.ok) {
        console.error("Delete failed:", data);
        return;
      }

      // ✅ instant UI update
      setNotes((prev) => prev.filter((note) => note._id !== id));

    } catch (error) {
      console.error("Error deleting:", error);
    }
  };

  const handleEdit = (note) => {
    setEditId(note._id);
    setTitle(note.title);
    setContent(note.content);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-xl bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-bold mb-4">Notes App</h1>

        <input
          className="border p-2 w-full mb-2"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 w-full mb-2"
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button
          onClick={addNote}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {editId ? "Update Note" : "Add Note"}
        </button>

        <div className="mt-6">
          {notes.length === 0 && (
            <p className="text-gray-500">No notes yet</p>
          )}

          {notes.map((note) => (
            <div key={note._id} className="border p-3 mb-3 rounded">
              <h2 className="font-bold">{note.title}</h2>
              <p>{note.content}</p>

              <p className="text-xs text-gray-400 mt-1">
                {new Date(note.createdAt).toLocaleString()}
              </p>

              <div className="mt-2">
                <button
                  onClick={() => handleEdit(note)}
                  className="text-blue-500 mr-4"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteNote(note._id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}