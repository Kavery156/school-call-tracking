
export default function Home() {
  return (
    <main style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      background: "#f1f5f9",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        background: "white",
        padding: "32px",
        borderRadius: "16px",
        width: "100%",
        maxWidth: "420px",
        textAlign: "center",
        boxShadow: "0 4px 16px #00000015"
      }}>
        <h1 style={{ color: "#1e3a8a" }}>
          Student Call Tracking
        </h1>
        <p style={{ color: "#64748b" }}>
          School Student Call Tracking System
        </p>
        <hr />
        <h2>Welcome</h2>
        <p>Manage student calls and follow-up details.</p>
        <a href="/login" style={{
          display: "block",
          background: "#2563eb",
          color: "white",
          padding: "14px",
          borderRadius: "8px",
          textDecoration: "none",
          marginTop: "20px"
        }}>
          Login
        </a>
      </div>
    </main>
  );
}

