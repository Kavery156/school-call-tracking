
"use client";

import { useState } from "react";

export default function LoginPage() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const email = userId.includes("@")
        ? userId.trim()
        : `staff-${userId.trim()}@schoolcall-login.com`;

      const response = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/auth/v1/token?grant_type=password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg || data.message || "Login failed. Check your details.");
      }

      localStorage.setItem("student_call_session", JSON.stringify(data));
      window.location.href = "/dashboard";
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Login failed"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
      background: "#eff6ff",
      fontFamily: "Arial, sans-serif"
    }}>
      <form onSubmit={handleLogin} style={{
        background: "white",
        padding: "30px",
        borderRadius: "14px",
        width: "100%",
        maxWidth: "400px",
        boxShadow: "0 4px 18px #00000015"
      }}>
        <h1 style={{ textAlign: "center", color: "#1e3a8a" }}>
          Student Call Tracking
        </h1>
        <p style={{ textAlign: "center", color: "#64748b" }}>
          Login to continue
        </p>

        <label>Staff ID / Admin Email</label>
        <input
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          required
          style={inputStyle}
          placeholder="Enter Staff ID or Admin Email"
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={inputStyle}
          placeholder="Enter password"
        />

        {message && (
          <p style={{ color: "red" }}>{message}</p>
        )}

        <button type="submit" disabled={loading} style={{
          width: "100%",
          padding: "14px",
          marginTop: "18px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "16px"
        }}>
          {loading ? "Please wait..." : "Login"}
        </button>
      </form>
    </main>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  marginTop: "8px",
  marginBottom: "18px",
  border: "1px solid #cbd5e1",
  borderRadius: "7px"
};

