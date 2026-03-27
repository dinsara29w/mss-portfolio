"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ProjectsAdmin() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [tags, setTags] = useState("");
  const [link, setLink] = useState("");
  const [order, setOrder] = useState("");

  const router = useRouter();

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    const res = await fetch("/api/projects");
    if (res.ok) {
      const data = await res.json();
      setProjects(data);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title,
      description,
      imageUrl,
      tags: tags.split(",").map(t => t.trim()).filter(Boolean),
      link,
      order: parseInt(order) || 0
    };

    const url = isEditing ? `/api/projects/${currentId}` : "/api/projects";
    const method = isEditing ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      resetForm();
      fetchProjects();
    } else {
      alert("Error saving project");
    }
  };

  const handleEdit = (p: any) => {
    setIsEditing(true);
    setCurrentId(p._id);
    setTitle(p.title);
    setDescription(p.description);
    setImageUrl(p.imageUrl);
    setTags(p.tags.join(", "));
    setLink(p.link || "");
    setOrder(p.order.toString());
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    const res = await fetch(`/api/projects/${id}`, { method: "DELETE" });
    if (res.ok) fetchProjects();
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentId("");
    setTitle("");
    setDescription("");
    setImageUrl("");
    setTags("");
    setLink("");
    setOrder("");
  };

  return (
    <div>
      <h1 style={{ fontSize: "2rem", marginBottom: "2rem" }}>Manage Projects</h1>
      
      <div style={{ backgroundColor: "white", padding: "2rem", borderRadius: "8px", marginBottom: "2rem", boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)" }}>
        <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>{isEditing ? "Edit Project" : "Add New Project"}</h2>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem" }}>Title</label>
            <input type="text" value={title} onChange={e => setTitle(e.target.value)} required style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem" }}>Image URL</label>
            <input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} required style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem" }}>Description</label>
            <textarea value={description} onChange={e => setDescription(e.target.value)} required style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} rows={3} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div>
              <label style={{ display: "block", marginBottom: "0.25rem" }}>Tags (comma separated)</label>
              <input type="text" value={tags} onChange={e => setTags(e.target.value)} style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.25rem" }}>Link</label>
              <input type="text" value={link} onChange={e => setLink(e.target.value)} style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.25rem" }}>Order</label>
              <input type="number" value={order} onChange={e => setOrder(e.target.value)} style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button type="submit" style={{ padding: "0.5rem 1rem", backgroundColor: "#3b82f6", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>{isEditing ? "Update" : "Create"}</button>
            {isEditing && <button type="button" onClick={resetForm} style={{ padding: "0.5rem 1rem", backgroundColor: "#e5e7eb", color: "black", border: "none", borderRadius: "4px", cursor: "pointer" }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div style={{ display: "grid", gap: "1rem" }}>
        {loading ? <p>Loading...</p> : projects.map(p => (
          <div key={p._id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "white", padding: "1.5rem", borderRadius: "8px", boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)" }}>
            <div>
              <h3 style={{ fontSize: "1.125rem", fontWeight: "bold" }}>{p.title}</h3>
              <p style={{ color: "#6b7280", fontSize: "0.875rem" }}>{p.tags.join(", ")} | Order: {p.order}</p>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => handleEdit(p)} style={{ padding: "0.25rem 0.5rem", backgroundColor: "#f59e0b", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Edit</button>
              <button onClick={() => handleDelete(p._id)} style={{ padding: "0.25rem 0.5rem", backgroundColor: "#ef4444", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
