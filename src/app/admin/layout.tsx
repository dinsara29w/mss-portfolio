import { auth } from "@/auth";
import Link from "next/link";
import React from "react";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "sans-serif", backgroundColor: "#f3f4f6", margin: 0 }}>
      {session && (
        <aside style={{ width: "250px", backgroundColor: "#1f2937", color: "white", padding: "2rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "2rem" }}>CMS Admin</h2>
          <nav style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <Link href="/admin" style={{ color: "white", textDecoration: "none" }}>Dashboard</Link>
            <Link href="/admin/projects" style={{ color: "white", textDecoration: "none" }}>Projects</Link>
            <Link href="/admin/reviews" style={{ color: "white", textDecoration: "none" }}>Reviews</Link>
            <Link href="/" style={{ color: "#9ca3af", textDecoration: "none", marginTop: "2rem" }}>&larr; Back to Site</Link>
          </nav>
        </aside>
      )}
      <main style={{ flex: 1, padding: "2rem", overflowY: "auto" }}>
        {children}
      </main>
    </div>
  );
}
