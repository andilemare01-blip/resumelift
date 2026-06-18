"use client";

import { useState } from "react";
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

  // SUBSCRIBE SYSTEM
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    if (!subscribeEmail) return;

    setLoading(true);

    const { error } = await supabase
      .from("subscribers")
      .insert([{ email: subscribeEmail }]);

    setLoading(false);

    if (error) {
      alert("Subscription failed: " + error.message);
    } else {
      alert("🎉 You are subscribed!");
      setSubscribeEmail("");
    }
  };

  // SAVE TO SUPABASE
  const saveToDatabase = async () => {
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
            template
          }
        }
      ])
      .select();

    if (error) {
      console.log("SUPABASE ERROR:", error);
      alert("Save failed: " + error.message);
      return null;
    }

    return data;
  };

  // PDF EXPORT
  const downloadPDF = async () => {
    const element = document.getElementById("cv-preview");
    if (!element) return;

    const html2canvas = (await import("html2canvas")).default;
    const jsPDF = (await import("jspdf")).jsPDF;

    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");

    const pdfWidth = 210;
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

    pdf.save(`${name || "ResumeLift-CV"}.pdf`);
  };

  // FINAL SUBMIT
  const handleSubmit = async () => {
    const result = await saveToDatabase();

    if (!result) return;

    await downloadPDF();

    alert("CV saved and downloaded successfully!");
  };

  const baseStyle = {
    width: "55%",
    padding: 50,
    borderRadius: 16,
    lineHeight: 1.7,
    background: "#fff",
    fontFamily: "Arial",
    color: "#1f1f1f",
    boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
  };

  const getStyle = () => {
    if (template === "modern") {
      return { ...baseStyle, borderTop: "6px solid #16a34a" };
    }
    if (template === "corporate") {
      return { ...baseStyle, borderTop: "6px solid #1d4ed8" };
    }
    return baseStyle;
  };

  return (
    <main style={{
      display: "flex",
      gap: 30,
      padding: 40,
      background: "#f4f6f8",
      minHeight: "100vh",
      fontFamily: "Arial"
    }}>

      {/* LEFT PANEL */}
      <div style={{
        width: "45%",
        background: "#fff",
        padding: 30,
        borderRadius: 16,
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)"
      }}>

        <h2>CV Builder</h2>

        <h3>Template</h3>
        <select
          value={template}
          onChange={(e) => setTemplate(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 20 }}
        >
          <option value="modern">Modern</option>
          <option value="corporate">Corporate</option>
          <option value="simple">Simple</option>
        </select>

        <h3>Personal Info</h3>

        <input placeholder="Full Name" value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />

        <input placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />

        <input placeholder="Phone" value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 10 }}
        />

        <input placeholder="Location" value={location}
          onChange={(e) => setLocation(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 20 }}
        />

        <h3>Summary</h3>
        <textarea value={summary}
          onChange={(e) => setSummary(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 20, height: 80 }}
        />

        <h3>Education</h3>
        <textarea value={education}
          onChange={(e) => setEducation(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 20, height: 80 }}
        />

        <h3>Experience</h3>
        <textarea value={experience}
          onChange={(e) => setExperience(e.target.value)}
          style={{ width: "100%", padding: 10, marginBottom: 20, height: 100 }}
        />

        <h3>Skills</h3>
        <input
          placeholder="e.g. Excel, Communication, Coding"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          style={{ width: "100%", padding: 10 }}
        />

        {/* SAVE BUTTON */}
        <button
          onClick={handleSubmit}
          style={{
            marginTop: 20,
            width: "100%",
            padding: 12,
            background: "#16a34a",
            color: "white",
            border: "none",
            borderRadius: 8,
            fontSize: 16,
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Save & Download PDF
        </button>

        {/* SUBSCRIBE BOX */}
        <div style={{ marginTop: 30, padding: 20, background: "#fff", borderRadius: 10 }}>
          <h3>📧 Subscribe for Job Updates</h3>

          <input
            placeholder="Enter your email"
            value={subscribeEmail}
            onChange={(e) => setSubscribeEmail(e.target.value)}
            style={{ width: "100%", padding: 10, marginBottom: 10 }}
          />

          <button
            onClick={handleSubscribe}
            disabled={loading}
            style={{
              width: "100%",
              padding: 12,
              background: "#16a34a",
              color: "white",
              border: "none",
              borderRadius: 8
            }}
          >
            {loading ? "Subscribing..." : "Subscribe Free"}
          </button>
        </div>

      </div>

      {/* RIGHT PREVIEW */}
      <div id="cv-preview" style={getStyle()}>

        <h1>{name || "YOUR NAME"}</h1>

        <p>{email} | {phone} | {location}</p>

        <hr style={{ margin: "20px 0" }} />

        <h3>PROFILE</h3>
        <p>{summary || "Professional summary goes here..."}</p>

        <h3>EDUCATION</h3>
        <p>{education || "Your education background..."}</p>

        <h3>EXPERIENCE</h3>
        <p>{experience || "Your work experience..."}</p>

        <h3>SKILLS</h3>
        <p>{skills || "Your skills..."}</p>

      </div>

    </main>
  );
}