"use client";

import { useQuery } from "@tanstack/react-query";
import { getTask } from "../../../lib/api";
import { useState } from "react";

export default function TaskPage({ params }: { params: { id: string } }) {
  const [dots, setDots] = useState(".");

  const { data } = useQuery({
    queryKey: ["task", params.id],
    queryFn: () => getTask(params.id),
    refetchInterval: (q) => {
      const status = q.state. data?.status;
      if (status === "processing") {
        // Animate dots
        setDots(prev => prev. length >= 3 ? "." : prev + ".");
      }
      return ["completed", "failed"]. includes(status) ? false : 3000;
    }
  });

  if (! data) {
    return (
      <div style={{ 
        padding: 40,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh"
      }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: 50,
            height: 50,
            border: "4px solid #334155",
            borderTopColor: "#60a5fa",
            borderRadius: "50%",
            animation: "spin 1s linear infinite",
            margin: "0 auto 20px"
          }} />
          <p style={{ color: "#94a3b8" }}>Loading task...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: 40, 
      maxWidth: 900, 
      margin: "auto",
      minHeight: "100vh",
      animation: "fadeIn 0.5s ease"
    }}>
      <a 
        href="/"
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateX(-5px)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateX(0)";
        }}
        style={{ 
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 16px",
          background: "rgba(37, 99, 235, 0.1)",
          borderRadius: 8,
          transition: "all 0.3s ease",
          fontWeight: 500
        }}
      >
        ← New Analysis
      </a>

      <h2 style={{ 
        marginTop: 24,
        display: "flex",
        alignItems: "center",
        gap:  12,
        flexWrap: "wrap"
      }}>
        Status: <StatusBadge status={data.status} />
      </h2>

      <div style={{
        ... card,
        animation: "slideInUp 0.6s ease 0.1s both"
      }}>
        <p style={{ marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 20 }}>🌐</span>
          <strong>Website:</strong> 
          <a href={data.url} target="_blank" rel="noopener noreferrer" 
            style={{ 
              color: "#60a5fa",
              transition: "color 0.3s ease"
            }}
            onMouseEnter={(e) => e.currentTarget.style.color = "#93c5fd"}
            onMouseLeave={(e) => e.currentTarget.style.color = "#60a5fa"}
          >
            {data.url}
          </a>
        </p>
        <p style={{ display: "flex", alignItems: "start", gap: 8 }}>
          <span style={{ fontSize:  20 }}>💬</span>
          <strong>Question:</strong> {data.question}
        </p>
      </div>

      {data.status === "processing" && (
        <div style={{
          ...card,
          animation: "slideInUp 0.6s ease 0.2s both",
          background: "linear-gradient(135deg, rgba(56, 189, 248, 0.1) 0%, rgba(37, 99, 235, 0.1) 100%)",
          borderColor: "#38bdf8"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{
              width: 24,
              height: 24,
              border: "3px solid #334155",
              borderTopColor: "#38bdf8",
              borderRadius: "50%",
              animation: "spin 1s linear infinite"
            }} />
            <span style={{ fontSize: 18 }}>Analyzing website content{dots}</span>
          </div>
          <div style={{
            marginTop: 16,
            height: 4,
            background: "#1e293b",
            borderRadius: 2,
            overflow: "hidden"
          }}>
            <div style={{
              height: "100%",
              background: "linear-gradient(90deg, #38bdf8, #2563eb)",
              animation: "progress 2s ease-in-out infinite"
            }} />
          </div>
        </div>
      )}

      {data.status === "completed" && (
        <div style={{
          ...card,
          animation: "slideInUp 0.6s ease 0.2s both, glow 2s ease-in-out infinite",
          background: "linear-gradient(135deg, rgba(74, 222, 128, 0.1) 0%, rgba(34, 197, 94, 0.1) 100%)",
          borderColor: "#4ade80"
        }}>
          <h3 style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: 8,
            color: "#4ade80",
            marginBottom: 16
          }}>
            <span style={{ fontSize: 24 }}>✨</span>
            AI Answer
          </h3>
          <div style={{ 
            whiteSpace: "pre-wrap",
            lineHeight: 1.8,
            color: "#e5e7eb",
            background: "rgba(15, 23, 42, 0.5)",
            padding: 20,
            borderRadius: 8,
            border: "1px solid rgba(74, 222, 128, 0.2)"
          }}>
            {data.answer}
          </div>
        </div>
      )}

      {data.status === "failed" && (
        <div style={{ 
          ...card, 
          background: "linear-gradient(135deg, rgba(248, 113, 113, 0.1) 0%, rgba(239, 68, 68, 0.1) 100%)",
          borderColor: "#f87171",
          animation: "slideInUp 0.6s ease 0.2s both, shake 0.5s ease"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 32 }}>❌</span>
            <div>
              <h3 style={{ color: "#f87171", margin: 0 }}>Analysis Failed</h3>
              <p style={{ color: "#fca5a5", marginTop: 8 }}>{data.error}</p>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInUp {
          from {
            opacity: 0;
            transform:  translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes progress {
          0% {
            width: 0%;
            opacity: 0.5;
          }
          50% {
            width: 50%;
            opacity: 1;
          }
          100% {
            width: 100%;
            opacity: 0.5;
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(74, 222, 128, 0.2);
          }
          50% {
            box-shadow: 0 0 30px rgba(74, 222, 128, 0.4);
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

function StatusBadge({ status }:  { status: string }) {
  const colors:  any = {
    pending: "#facc15",
    processing: "#38bdf8",
    completed:  "#4ade80",
    failed:  "#f87171",
  };

  const icons:  any = {
    pending: "⏱️",
    processing: "⚡",
    completed: "✅",
    failed: "❌"
  };

  return (
    <span
      style={{
        padding: "6px 14px",
        borderRadius: 999,
        background: colors[status],
        color: "#020617",
        fontWeight: 600,
        fontSize: 13,
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        animation: status === "processing" ? "pulse 2s ease-in-out infinite" : "none",
        boxShadow: `0 4px 12px ${colors[status]}40`
      }}
    >
      <span>{icons[status]}</span>
      {status. toUpperCase()}
    </span>
  );
}

const card = {
  marginTop: 20,
  padding: 24,
  borderRadius: 12,
  background: "#020617",
  border: "2px solid #1e293b",
  transition: "all 0.3s ease"
};