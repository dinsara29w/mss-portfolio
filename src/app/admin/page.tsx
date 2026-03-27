import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminDashboard() {
  const session = await auth();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div>
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem", color: "#111827" }}>Dashboard Overview</h1>
      <p style={{ color: "#4b5563", marginBottom: "2rem" }}>Welcome to your CMS Admin Dashboard. Use the sidebar to manage your portfolio content.</p>
      
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem" }}>
        <div style={{ backgroundColor: "white", padding: "2rem", borderRadius: "8px", boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)" }}>
          <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>Projects</h2>
          <p style={{ marginBottom: "1.5rem", color: "#6b7280" }}>Manage your portfolio items, case studies, and projects.</p>
          <Link href="/admin/projects" style={{ display: "inline-block", padding: "0.5rem 1rem", backgroundColor: "#3b82f6", color: "white", textDecoration: "none", borderRadius: "4px" }}>Manage Projects</Link>
        </div>
        <div style={{ backgroundColor: "white", padding: "2rem", borderRadius: "8px", boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)" }}>
          <h2 style={{ fontSize: "1.25rem", marginBottom: "1rem" }}>Reviews</h2>
          <p style={{ marginBottom: "1.5rem", color: "#6b7280" }}>Manage client testimonials and reviews.</p>
          <Link href="/admin/reviews" style={{ display: "inline-block", padding: "0.5rem 1rem", backgroundColor: "#10b981", color: "white", textDecoration: "none", borderRadius: "4px" }}>Manage Reviews</Link>
        </div>
      </div>
    </div>
  );
}
