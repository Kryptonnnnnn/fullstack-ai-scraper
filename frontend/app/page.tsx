"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createTask } from "../lib/api";

export default function HomePage() {
  const router = useRouter();

  const [url, setUrl] = useState("");
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [focusedInput, setFocusedInput] = useState(null);

  async function handleSubmit() {
    setError("");

    if (!url.startsWith("http")) {
      setError("Enter a valid website URL (https://...)");
      return;
    }

    if (question.trim().length < 5) {
      setError("Please enter a meaningful question");
      return;
    }

    try {
      setLoading(true);
      const task = await createTask(url, question);
      router.push(`/task/${task.id}`);
    } catch {
      setError("Failed to submit task");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ 
      minHeight: "100vh", 
      display: "grid", 
      placeItems:  "center",
      background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Animated background circles */}
      <div style={{
        position: "absolute",
        width: "500px",
        height: "500px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(37, 99, 235, 0.15) 0%, transparent 70%)",
        top: "-250px",
        right: "-250px",
        animation: "pulse 8s ease-in-out infinite"
      }} />
      <div style={{
        position: "absolute",
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
        bottom: "-200px",
        left: "-200px",
        animation: "pulse 6s ease-in-out infinite"
      }} />

      <div
        style={{
          width: 520,
          background: "rgba(2, 6, 23, 0.8)",
          backdropFilter: "blur(20px)",
          padding: 32,
          borderRadius: 16,
          boxShadow:  "0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)",
          transform: loading ? "scale(0.98)" : "scale(1)",
          transition: "transform 0.3s ease",
          position: "relative",
          zIndex: 1
        }}
      >
        <div style={{ 
          textAlign: "center", 
          marginBottom: 24,
          animation: "fadeInDown 0.6s ease"
        }}>
          <div style={{
            fontSize: 48,
            marginBottom: 12,
            animation: "bounce 2s ease infinite"
          }}>
            🤖
          </div>
          <h1 style={{ 
            marginBottom: 8,
            background: "linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)",
            WebkitBackgroundClip:  "text",
            WebkitTextFillColor: "transparent",
            fontSize: 32,
            fontWeight: 700
          }}>
            AI Website Analyzer
          </h1>
          <p style={{ color: "#94a3b8", marginBottom: 0 }}>
            Ask questions about any website using AI-powered analysis
          </p>
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ 
            display: "block", 
            marginBottom: 8,
            fontWeight: 500,
            color: focusedInput === "url" ? "#60a5fa" : "#94a3b8",
            transition: "color 0.3s ease"
          }}>
            🌐 Website URL
          </label>
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onFocus={() => setFocusedInput("url")}
            onBlur={() => setFocusedInput(null)}
            placeholder="https://example.com"
            style={{
              ... inputStyle,
              borderColor: focusedInput === "url" ? "#2563eb" : "#334155",
              transform: focusedInput === "url" ? "translateY(-2px)" : "translateY(0)",
              boxShadow:  focusedInput === "url" 
                ? "0 4px 12px rgba(37, 99, 235, 0.3)" 
                :  "none"
            }}
          />
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ 
            display: "block", 
            marginBottom:  8,
            fontWeight:  500,
            color: focusedInput === "question" ?  "#60a5fa" : "#94a3b8",
            transition: "color 0.3s ease"
          }}>
            💬 Question
          </label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onFocus={() => setFocusedInput("question")}
            onBlur={() => setFocusedInput(null)}
            placeholder="What is this website about?"
            rows={3}
            style={{
              ... inputStyle,
              resize: "vertical",
              borderColor: focusedInput === "question" ? "#2563eb" :  "#334155",
              transform:  focusedInput === "question" ?  "translateY(-2px)" : "translateY(0)",
              boxShadow: focusedInput === "question" 
                ? "0 4px 12px rgba(37, 99, 235, 0.3)" 
                : "none"
            }}
          />
        </div>

        {error && (
          <div style={{ 
            color: "#f87171", 
            marginBottom: 16,
            padding: 12,
            background: "rgba(248, 113, 113, 0.1)",
            borderRadius: 8,
            border: "1px solid rgba(248, 113, 113, 0.3)",
            animation: "shake 0.5s ease"
          }}>
            ❌ {error}
          </div>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading}
          onMouseEnter={(e) => {
            if (! loading) {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(37, 99, 235, 0.4)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style. boxShadow = "0 4px 12px rgba(37, 99, 235, 0.3)";
          }}
          style={{
            width: "100%",
            padding: 14,
            borderRadius: 10,
            background: loading 
              ? "linear-gradient(135deg, #475569 0%, #334155 100%)" 
              : "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
            color: "white",
            fontWeight: 600,
            fontSize: 16,
            cursor: loading ? "not-allowed" : "pointer",
            border: "none",
            transition: "all 0.3s ease",
            boxShadow: loading ?  "none" : "0 4px 12px rgba(37, 99, 235, 0.3)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 8
          }}
        >
          {loading ? (
            <>
              <span style={{ 
                display: "inline-block",
                width: 16,
                height: 16,
                border: "2px solid #fff",
                borderTopColor: "transparent",
                borderRadius: "50%",
                animation: "spin 0.8s linear infinite"
              }} />
              Analyzing...
            </>
          ) : (
            <>
              ✨ Analyze Website
            </>
          )}
        </button>

        <div style={{
          marginTop: 20,
          textAlign: "center",
          color: "#64748b",
          fontSize: 13
        }}>
          <p>🔒 Secure • ⚡ Fast • 🎯 Accurate</p>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform:  translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes shake {
          0%, 100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-10px);
          }
          75% {
            transform: translateX(10px);
          }
        }
      `}</style>
    </div>
  );
}

const inputStyle = {
  width:  "100%",
  padding:  12,
  borderRadius: 10,
  border: "2px solid #334155",
  background: "rgba(15, 23, 42, 0.5)",
  color: "#e5e7eb",
  marginBottom: 0,
  fontSize: 15,
  transition: "all 0.3s ease",
  outline: "none",
  fontFamily: "inherit"
};