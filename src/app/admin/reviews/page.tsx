"use client";
import { useState, useEffect } from "react";

export default function ReviewsAdmin() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [isEditing, setIsEditing] = useState(false);
  const [currentId, setCurrentId] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [text, setText] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [rating, setRating] = useState("5");
  const [order, setOrder] = useState("");

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const res = await fetch("/api/reviews");
    if (res.ok) {
      const data = await res.json();
      setReviews(data);
    }
    setLoading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name,
      role,
      text,
      imageUrl,
      rating: parseInt(rating) || 5,
      order: parseInt(order) || 0
    };

    const url = isEditing ? `/api/reviews/${currentId}` : "/api/reviews";
    const method = isEditing ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      resetForm();
      fetchReviews();
    } else {
      alert("Error saving review");
    }
  };

  const handleEdit = (r: any) => {
    setIsEditing(true);
    setCurrentId(r._id);
    setName(r.name);
    setRole(r.role || "");
    setText(r.text);
    setImageUrl(r.imageUrl || "");
    setRating(r.rating.toString());
    setOrder(r.order.toString());
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    const res = await fetch(`/api/reviews/${id}`, { method: "DELETE" });
    if (res.ok) fetchReviews();
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentId("");
    setName("");
    setRole("");
    setText("");
    setImageUrl("");
    setRating("5");
    setOrder("");
  };

  return (
    <div>
      <h1 style={{ fontSize: "2rem", marginBottom: "2rem" }}>Manage Reviews</h1>
      
      <div style={{ backgroundColor: "white", padding: "2rem", borderRadius: "8px", marginBottom: "2rem", boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)" }}>
        <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>{isEditing ? "Edit Review" : "Add New Review"}</h2>
        <form onSubmit={handleSubmit} style={{ display: "grid", gap: "1rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div>
              <label style={{ display: "block", marginBottom: "0.25rem" }}>Name</label>
              <input type="text" value={name} onChange={e => setName(e.target.value)} required style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.25rem" }}>Role/Company</label>
              <input type="text" value={role} onChange={e => setRole(e.target.value)} style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
            </div>
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "0.25rem" }}>Text</label>
            <textarea value={text} onChange={e => setText(e.target.value)} required style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} rows={3} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
             <div>
              <label style={{ display: "block", marginBottom: "0.25rem" }}>Image URL</label>
              <input type="text" value={imageUrl} onChange={e => setImageUrl(e.target.value)} style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.25rem" }}>Rating (1-5)</label>
              <input type="number" min="1" max="5" value={rating} onChange={e => setRating(e.target.value)} style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
            </div>
            <div>
              <label style={{ display: "block", marginBottom: "0.25rem" }}>Order</label>
              <input type="number" value={order} onChange={e => setOrder(e.target.value)} style={{ width: "100%", padding: "0.5rem", border: "1px solid #ccc", borderRadius: "4px" }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
            <button type="submit" style={{ padding: "0.5rem 1rem", backgroundColor: "#10b981", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>{isEditing ? "Update" : "Create"}</button>
            {isEditing && <button type="button" onClick={resetForm} style={{ padding: "0.5rem 1rem", backgroundColor: "#e5e7eb", color: "black", border: "none", borderRadius: "4px", cursor: "pointer" }}>Cancel</button>}
          </div>
        </form>
      </div>

      <div style={{ display: "grid", gap: "1rem" }}>
        {loading ? <p>Loading...</p> : reviews.map(r => (
          <div key={r._id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "white", padding: "1.5rem", borderRadius: "8px", boxShadow: "0 1px 2px 0 rgb(0 0 0 / 0.05)" }}>
            <div>
              <h3 style={{ fontSize: "1.125rem", fontWeight: "bold" }}>{r.name} {r.role && <span style={{ fontWeight: "normal", color: "#6b7280" }}>- {r.role}</span>}</h3>
              <p style={{ color: "#4b5563", fontSize: "0.875rem", marginTop: "0.5rem" }}>"{r.text.substring(0, 100)}..."</p>
              <p style={{ color: "#6b7280", fontSize: "0.75rem", marginTop: "0.5rem" }}>Rating: {r.rating}/5 | Order: {r.order}</p>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => handleEdit(r)} style={{ padding: "0.25rem 0.5rem", backgroundColor: "#f59e0b", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Edit</button>
              <button onClick={() => handleDelete(r._id)} style={{ padding: "0.25rem 0.5rem", backgroundColor: "#ef4444", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
