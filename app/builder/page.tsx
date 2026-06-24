"use client";

import { useEffect, useRef, useState } from "react";
import { supabase } from "../../lib/supabaseClient";

export default function BuilderPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [summary, setSummary] = useState("");
  const [education, setEducation] = useState("");
  const [experience, setExperience] = useState("");
  const [skills, setSkills] = useState("");
  const [template, setTemplate] = useState("modern");

  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const autosaveTimeout = useRef<NodeJS.Timeout | null>(null);

  // AUTO SAVE
  useEffect(() => {
    if (autosaveTimeout.current) clearTimeout(autosaveTimeout.current);

    autosaveTimeout.current = setTimeout(() => {
      autoSaveDraft();
    }, 1500);
  }, [name, email, phone, location, summary, education, experience, skills, template]);

  const autoSaveDraft = async () => {
    try {
      await supabase.from("job_seekers").upsert({
        cv_data: {
          name,
          email,
          phone,
          location,
          summary,
          education,
          experience,
          skills,
          template,
          draft: true,
        },
      });
    } catch (err) {
      console.log("Auto-save error:", err);
    }
  };

  // SUBSCRIBE
  const handleSubscribe = async () => {
    if (!subscribeEmail) return;

    setLoading(true);

    const { error } = await supabase
      .from("subscribers")
      .insert([{ email: subscribeEmail }]);

    setLoading(false);

    if (error) alert("Subscription failed: " + error.message);
    else {
      alert("🎉 Subscribed!");
      setSubscribeEmail("");
    }
  };

  // SAVE
  const saveToDatabase = async () => {
    setSaving(true);

    const { data, error } = await supabase
      .from("job_seekers")
      .insert([
        {
          cv_data: {
            name,
            email,
            phone,
            location,
            summary,
            education,
            experience,
            skills,
            template,
            draft: false,
          },
        },
      ])
      .select();

    setSaving(false);

    if (error) {
      alert(error.message);
      return null;
    }

    return data;
  };

  // PDF
  const downloadPDF = async () => {
    const element = document.getElementById("cv-preview");
    if (!element) return;

    const html2canvas = (await import("html2canvas")).default;
    const { jsPDF } = await import("jspdf");

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#fff",
    });

    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const pageWidth = 210;
    const imgWidth = pageWidth - 20;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 10, 10, imgWidth, imgHeight);
    pdf.save(`${name || "ResumeLift-CV"}.pdf`);
  };

  const handleSubmit = async () => {
    const result = await saveToDatabase();
    if (!result) return;

    await downloadPDF();
    alert("CV saved + PDF downloaded!");
  };

  // COMING SOON ACTION
  const comingSoon = (feature: string) => {
    alert(`${feature} 🚀 Coming Soon — Stay tuned!`);
  };

  // STYLE
  const getStyle = () => {
    const base: React.CSSProperties = {
      background: "#fff",
      padding: 24,
      borderRadius: 12,
      fontFamily: "Arial",
      color: "#111",
      boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
      width: "100%",
      maxWidth: 700,
      margin: "0 auto",
    };

    if (template === "modern") return { ...base, borderTop: "6px solid #16a34a" };
    if (template === "corporate") return { ...base, borderTop: "6px solid #1d4ed8" };

    return base;
  };

  const textPreview: React.CSSProperties = {
    whiteSpace: "pre-line",
    lineHeight: 1.6,
    marginBottom: 12,
  };

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        padding: 15,
        background: "#f4f6f8",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1>ResumeLift CV Builder</h1>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 20,
          justifyContent: "center",
        }}
      >
        {/* FORM */}
        <div
          style={{
            flex: 1,
            minWidth: 320,
            maxWidth: 500,
            background: "#fff",
            padding: 20,
            borderRadius: 12,
          }}
        >
          <h2>Build CV</h2>

          <input placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
          <input placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} style={inputStyle} />
          <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} style={inputStyle} />

          <textarea placeholder="Summary" value={summary} onChange={(e) => setSummary(e.target.value)} style={textStyle} />
          <textarea placeholder="Education" value={education} onChange={(e) => setEducation(e.target.value)} style={textStyle} />
          <textarea placeholder="Experience" value={experience} onChange={(e) => setExperience(e.target.value)} style={textStyle} />

          <input placeholder="Skills" value={skills} onChange={(e) => setSkills(e.target.value)} style={inputStyle} />

          <button onClick={handleSubmit} style={btnStyle}>
            {saving ? "Saving..." : "Save + Download PDF"}
          </button>

          {/* COMING SOON SECTION */}
          <div style={{ marginTop: 20 }}>
            <h3>✨ Coming Soon Features</h3>

            <button style={comingSoonBtn} onClick={() => comingSoon("AI CV Review")}>
              AI CV Review
            </button>

            <button style={comingSoonBtn} onClick={() => comingSoon("Job Matching")}>
              Job Matching
            </button>

            <button style={comingSoonBtn} onClick={() => comingSoon("Cover Letter Generator")}>
              Cover Letter Generator
            </button>

            <button style={comingSoonBtn} onClick={() => comingSoon("CV Templates Library")}>
              CV Templates Library
            </button>

            <button style={comingSoonBtn} onClick={() => comingSoon("One-Click Apply System")}>
              One-Click Apply System
            </button>
          </div>

          <h3 style={{ marginTop: 20 }}>Subscribe</h3>
          <input value={subscribeEmail} onChange={(e) => setSubscribeEmail(e.target.value)} style={inputStyle} />
          <button onClick={handleSubscribe} style={btnStyle}>
            {loading ? "Loading..." : "Subscribe"}
          </button>
        </div>

        {/* PREVIEW */}
        <div style={{ flex: 1, minWidth: 320 }}>
          <div id="cv-preview" style={getStyle()}>
            <h1>{name || "YOUR NAME"}</h1>
            <p>{email} | {phone} | {location}</p>

            <h3>PROFILE</h3>
            <p style={textPreview}>{summary}</p>

            <h3>EDUCATION</h3>
            <p style={textPreview}>{education}</p>

            <h3>EXPERIENCE</h3>
            <p style={textPreview}>{experience}</p>

            <h3>SKILLS</h3>
            <p style={textPreview}>{skills}</p>
          </div>
        </div>
      </div>
    </main>
  );
}

// STYLES
const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: 10,
  marginBottom: 10,
  border: "1px solid #ddd",
  borderRadius: 6,
};

const textStyle: React.CSSProperties = {
  width: "100%",
  padding: 10,
  marginBottom: 10,
  height: 80,
  border: "1px solid #ddd",
  borderRadius: 6,
};

const btnStyle: React.CSSProperties = {
  width: "100%",
  padding: 12,
  background: "#16a34a",
  color: "white",
  border: "none",
  borderRadius: 8,
  marginTop: 10,
};

const comingSoonBtn: React.CSSProperties = {
  width: "100%",
  padding: 10,
  marginTop: 8,
  background: "#111827",
  color: "white",
  border: "none",
  borderRadius: 6,
};