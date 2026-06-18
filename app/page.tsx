import Link from "next/link";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        color: "white",
        textAlign: "center",
        fontFamily: "Arial",
        padding: 20
      }}
    >
      <h1 style={{ fontSize: 50, marginBottom: 10 }}>
        ResumeLift 🚀
      </h1>

      <p style={{ fontSize: 18, marginBottom: 30 }}>
        Build professional CVs in seconds
      </p>

      {/* NAV BUTTON */}
      <Link href="/builder">
        <button
          style={{
            padding: "15px 30px",
            fontSize: 18,
            background: "white",
            color: "#764ba2",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: "bold",
            marginBottom: 40
          }}
        >
          Get Started 🚀
        </button>
      </Link>

      {/* SIMPLE PREVIEW FORM (NOT CONNECTED YET) */}
      <div
        style={{
          background: "rgba(255,255,255,0.15)",
          padding: 20,
          borderRadius: 12,
          width: "100%",
          maxWidth: 400
        }}
      >
        <h2 style={{ marginBottom: 15 }}>Quick CV Preview</h2>

        <input placeholder="Full Name" style={inputStyle} />
        <input placeholder="Email" style={inputStyle} />
        <input placeholder="Job Type" style={inputStyle} />
        <input placeholder="Skills" style={inputStyle} />

        <button style={buttonStyle}>
          Submit (Not Connected Yet)
        </button>
      </div>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  padding: 10,
  marginBottom: 10,
  borderRadius: 6,
  border: "none"
};

const buttonStyle = {
  width: "100%",
  padding: 12,
  background: "#ffffff",
  color: "#764ba2",
  fontWeight: "bold",
  border: "none",
  borderRadius: 6,
  cursor: "pointer"
};