"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useUserStore } from "@/lib/store/userStore";

// ─── Design tokens (mirror Tailwind config) ───────────────────────────────────
const C = {
  primary: "#D9622B",
  cream: "#FAF6F0",
  ink: "#2B2420",
  white: "#FFFFFF",
  border: "rgba(43,36,32,0.12)",
};

// ─── Step metadata ─────────────────────────────────────────────────────────────
const STEPS = [
  { id: 1, label: "Profile" },
  { id: 2, label: "Documents" },
  { id: 3, label: "Kitchen" },
  { id: 4, label: "Review" },
];

// ═══════════════════════════════════════════════════════════════════════════════
// TOP BAR
// ═══════════════════════════════════════════════════════════════════════════════
function TopBar({ step, onSave }: { step: number; onSave: () => void }) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 32px",
        height: 60,
        borderBottom: `1px solid ${C.border}`,
        background: C.white,
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <Link
          href="/"
          style={{
            fontFamily: "Georgia, serif",
            fontWeight: 900,
            fontSize: 20,
            color: C.primary,
            textDecoration: "none",
          }}
        >
          SolBites
        </Link>
        <span style={{ color: C.border, fontSize: 20 }}>|</span>
        <span style={{ fontSize: 14, color: C.ink, opacity: 0.7 }}>
          Chef Onboarding
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {step < 4 && (
          <button
            onClick={onSave}
            style={{
              fontSize: 13,
              color: C.ink,
              opacity: 0.6,
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            Save Progress
          </button>
        )}
        {step === 4 && (
          <button
            onClick={onSave}
            style={{
              fontSize: 13,
              color: C.ink,
              opacity: 0.6,
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            Save & Exit
          </button>
        )}
        {/* Avatar */}
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#E8C9B0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 13,
            fontWeight: 600,
            color: C.primary,
          }}
        >
          SM
        </div>
      </div>
    </header>
  );
}

// ─── Step Progress Bar ─────────────────────────────────────────────────────────
function StepBar({ current }: { current: number }) {
  const pct = ((current - 1) / (STEPS.length - 1)) * 100;
  return (
    <div style={{ marginBottom: 40 }}>
      {/* track */}
      <div
        style={{
          height: 4,
          background: "rgba(43,36,32,0.1)",
          borderRadius: 2,
          marginBottom: 16,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: `${pct}%`,
            background: C.primary,
            borderRadius: 2,
            transition: "width 0.4s ease",
          }}
        />
      </div>
      {/* labels */}
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {STEPS.map((s) => {
          const done = s.id < current;
          const active = s.id === current;
          return (
            <div
              key={s.id}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: done || active ? C.primary : "rgba(43,36,32,0.08)",
                  color: done || active ? C.white : "rgba(43,36,32,0.35)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 600,
                  transition: "background 0.3s",
                }}
              >
                {done ? "✓" : s.id}
              </div>
              <span
                style={{
                  fontSize: 11,
                  color: active ? C.primary : done ? C.ink : "rgba(43,36,32,0.4)",
                  fontWeight: active ? 600 : 400,
                }}
              >
                {s.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Shared input style ────────────────────────────────────────────────────────
const inputStyle: React.CSSProperties = {
  width: "100%",
  border: `1px solid rgba(43,36,32,0.15)`,
  borderRadius: 8,
  padding: "10px 14px",
  fontSize: 14,
  color: C.ink,
  background: C.white,
  outline: "none",
  boxSizing: "border-box",
  fontFamily: "inherit",
};

// ─── Section card ──────────────────────────────────────────────────────────────
function Section({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: C.white,
        border: `1px solid rgba(43,36,32,0.08)`,
        borderRadius: 12,
        padding: "24px",
        marginBottom: 20,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#FEF0E8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
          }}
        >
          {icon}
        </div>
        <h2
          style={{
            fontSize: 16,
            fontWeight: 600,
            color: C.ink,
            margin: 0,
            fontFamily: "inherit",
          }}
        >
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

// ─── AI Recommendation box ─────────────────────────────────────────────────────
function AiBox({ text }: { text: string }) {
  return (
    <div
      style={{
        background: "#FEF8F4",
        border: `1px solid rgba(217,98,43,0.2)`,
        borderRadius: 10,
        padding: "14px 16px",
        display: "flex",
        gap: 12,
        alignItems: "flex-start",
        marginTop: 4,
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          background: C.primary,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          flexShrink: 0,
        }}
      >
        ✦
      </div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.primary, marginBottom: 4 }}>
          Sol AI Recommendation
        </div>
        <p style={{ fontSize: 13, color: C.ink, margin: 0, lineHeight: 1.55 }}>{text}</p>
      </div>
    </div>
  );
}

// ─── File upload drop zone ─────────────────────────────────────────────────────
function DropZone({ label, icon, subLabel }: { label: string; icon: string; subLabel?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);

  const handleFile = (f: File) => setFileName(f.name);

  return (
    <div
      onClick={() => ref.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const f = e.dataTransfer.files[0];
        if (f) handleFile(f);
      }}
      style={{
        border: `1.5px dashed ${dragging ? C.primary : "rgba(43,36,32,0.2)"}`,
        borderRadius: 10,
        padding: "28px 20px",
        textAlign: "center",
        cursor: "pointer",
        background: dragging ? "#FEF8F4" : "transparent",
        transition: "all 0.2s",
      }}
    >
      <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
      {fileName ? (
        <p style={{ fontSize: 13, color: C.primary, fontWeight: 500, margin: 0 }}>{fileName}</p>
      ) : (
        <>
          <p style={{ fontSize: 14, color: C.ink, margin: "0 0 4px" }}>
            {label}{" "}
            <span style={{ color: C.primary, textDecoration: "underline" }}>browse files</span>
          </p>
          {subLabel && (
            <p style={{ fontSize: 12, color: "rgba(43,36,32,0.45)", margin: 0 }}>{subLabel}</p>
          )}
        </>
      )}
      <input
        ref={ref}
        type="file"
        style={{ display: "none" }}
        onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
      />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 1 — Profile Details
// ═══════════════════════════════════════════════════════════════════════════════
function Step1Profile({
  onNext,
  kitchenName,
  setKitchenName,
  cuisineType,
  setCuisineType,
  fullName,
  setFullName,
  capacity,
  setCapacity,
}: {
  onNext: () => void;
  kitchenName: string;
  setKitchenName: (v: string) => void;
  cuisineType: string;
  setCuisineType: (v: string) => void;
  fullName: string;
  setFullName: (v: string) => void;
  capacity: number;
  setCapacity: (v: number) => void;
}) {
  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const [activeDays, setActiveDays] = useState(["Tue", "Wed", "Thu", "Fri"]);
  const [logistics, setLogistics] = useState<"pickup" | "delivery" | "hybrid">("hybrid");

  const toggleDay = (d: string) =>
    setActiveDays((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]
    );

  return (
    <div>
      {/* Personal Identity */}
      <Section icon="👤" title="Personal Identity">
        <div style={{ display: "flex", gap: 16, marginBottom: 14 }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>Full Name</label>
            <input
              style={inputStyle}
              placeholder="Enter your full legal name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>Phone Number</label>
            <div style={{ display: "flex", border: `1px solid rgba(43,36,32,0.15)`, borderRadius: 8, overflow: "hidden" }}>
              <span style={{ padding: "10px 12px", fontSize: 14, color: "rgba(43,36,32,0.5)", background: "#F7F3EE", borderRight: `1px solid rgba(43,36,32,0.1)` }}>+91</span>
              <input style={{ ...inputStyle, border: "none", borderRadius: 0, flex: 1 }} placeholder="98765 43210" />
            </div>
          </div>
        </div>
        <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>Email Address</label>
        <input style={{ ...inputStyle, marginBottom: 14 }} placeholder="maria.cooks@example.com" type="email" />

        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>Kitchen / Business Name</label>
            <input
              style={inputStyle}
              placeholder="e.g. Maria's Kitchen"
              value={kitchenName}
              onChange={(e) => setKitchenName(e.target.value)}
            />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>Cuisines (comma separated)</label>
            <input
              style={inputStyle}
              placeholder="e.g. South Indian, Tiffin"
              value={cuisineType}
              onChange={(e) => setCuisineType(e.target.value)}
            />
          </div>
        </div>
      </Section>

      {/* Kitchen Location */}
      <Section icon="📍" title="Kitchen Location">
        <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>Primary Address</label>
        <div style={{ position: "relative", marginBottom: 14 }}>
          <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", fontSize: 14 }}>🔍</span>
          <input style={{ ...inputStyle, paddingLeft: 36 }} placeholder="Search your street or locality..." />
        </div>
        <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
          <div style={{ flex: 2 }}>
            <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>Apartment / Flat / House Number</label>
            <input style={inputStyle} placeholder="e.g. 402, Green Meadows" />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>Pincode / Zip Code</label>
            <input style={inputStyle} placeholder="560001" />
          </div>
        </div>
        {/* Map placeholder */}
        <div
          style={{
            height: 120,
            borderRadius: 10,
            background: "linear-gradient(135deg, #e8ddd4 0%, #d4c5b8 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: C.primary,
              boxShadow: `0 0 0 6px rgba(217,98,43,0.25)`,
            }}
          />
          <span style={{ position: "absolute", bottom: 8, left: 12, fontSize: 11, color: "rgba(43,36,32,0.4)" }}>
            Chef's Neighbourhood
          </span>
        </div>
      </Section>

      {/* Logistics Preference */}
      <Section icon="🛵" title="Logistics Preference">
        <div style={{ display: "flex", gap: 12 }}>
          {(
            [
              { key: "pickup", icon: "🏪", label: "Pickup Only", desc: "Customers collect directly from your kitchen." },
              { key: "delivery", icon: "🛵", label: "Delivery Only", desc: "We handle logistics or you ship to customers." },
              { key: "hybrid", icon: "🔀", label: "Hybrid Model", desc: "Support both self pickup and local delivery." },
            ] as const
          ).map((opt) => (
            <button
              key={opt.key}
              onClick={() => setLogistics(opt.key)}
              style={{
                flex: 1,
                border: `1.5px solid ${logistics === opt.key ? C.primary : "rgba(43,36,32,0.12)"}`,
                borderRadius: 10,
                padding: "16px 10px",
                background: logistics === opt.key ? "#FEF8F4" : C.white,
                cursor: "pointer",
                textAlign: "center",
                transition: "all 0.2s",
              }}
            >
              <div style={{ fontSize: 22, marginBottom: 8 }}>{opt.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: C.ink, marginBottom: 4 }}>{opt.label}</div>
              <div style={{ fontSize: 11, color: "rgba(43,36,32,0.5)", lineHeight: 1.4 }}>{opt.desc}</div>
            </button>
          ))}
        </div>
      </Section>

      {/* Availability & Scale */}
      <Section icon="🕐" title="Availability & Scale">
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span style={{ fontSize: 13, color: C.ink }}>Daily Meal Capacity</span>
          <span style={{ fontSize: 13, fontWeight: 700, color: C.primary }}>{capacity} Meals</span>
        </div>
        <input
          type="range"
          min={10}
          max={100}
          value={capacity}
          onChange={(e) => setCapacity(Number(e.target.value))}
          style={{
            width: "100%",
            accentColor: C.primary,
            marginBottom: 6,
            cursor: "pointer",
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "rgba(43,36,32,0.4)", marginBottom: 20 }}>
          <span>10</span><span>25</span><span>50</span><span>100</span>
        </div>

        <div style={{ fontSize: 13, color: C.ink, marginBottom: 10 }}>Operating Days</div>
        <div style={{ display: "flex", gap: 8 }}>
          {DAYS.map((d) => (
            <button
              key={d}
              onClick={() => toggleDay(d)}
              style={{
                width: 38,
                height: 38,
                borderRadius: "50%",
                border: `1.5px solid ${activeDays.includes(d) ? C.primary : "rgba(43,36,32,0.15)"}`,
                background: activeDays.includes(d) ? C.primary : "transparent",
                color: activeDays.includes(d) ? C.white : C.ink,
                fontSize: 11,
                fontWeight: 600,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              {d}
            </button>
          ))}
        </div>
      </Section>

      <AiBox text="Based on your locality, there is a high demand for **home-style lunches** during weekdays. Operating from Monday to Friday with a 25 meal capacity is a great start for your neighbourhood!" />

      <button
        onClick={onNext}
        style={{
          width: "100%",
          marginTop: 24,
          padding: "14px",
          background: C.primary,
          color: C.white,
          border: "none",
          borderRadius: 10,
          fontSize: 15,
          fontWeight: 600,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          transition: "opacity 0.2s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.opacity = "0.88")}
        onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
      >
        Continue to Documents →
      </button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 2 — Required Documents
// ═══════════════════════════════════════════════════════════════════════════════
function Step2Documents({
  onNext,
  onBack,
  fssaiNumber,
  setFssaiNumber,
}: {
  onNext: () => void;
  onBack: () => void;
  fssaiNumber: string;
  setFssaiNumber: (v: string) => void;
}) {
  return (
    <div>
      {/* Government Photo ID */}
      <Section icon="🪪" title="Government Photo ID">
        <p style={{ fontSize: 13, color: "rgba(43,36,32,0.6)", marginTop: -10, marginBottom: 16 }}>
          Please provide a valid national ID or Driver's License.
        </p>
        <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>ID Number</label>
        <input style={{ ...inputStyle, marginBottom: 14 }} placeholder="Enter your unique identification number" />
        <DropZone label="Drop your ID file here or" icon="☁️" subLabel="Supports JPG, PNG or PDF up to 5MB" />
      </Section>

      {/* FSSAI License */}
      <Section icon="📋" title="FSSAI License">
        <p style={{ fontSize: 13, color: "rgba(43,36,32,0.6)", marginTop: -10, marginBottom: 16 }}>
          Mandatory food safety certification for home kitchens.
        </p>
        <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>14-digit Registration Number</label>
        <input
          style={{ ...inputStyle, marginBottom: 14 }}
          placeholder="e.g. 12345678901234"
          value={fssaiNumber}
          onChange={(e) => setFssaiNumber(e.target.value)}
        />
        <DropZone label="Upload FSSAI License" icon="📄" subLabel="Max file size 2MB" />
      </Section>

      {/* Payout Details */}
      <Section icon="🏦" title="Payout Details">
        <p style={{ fontSize: 13, color: "rgba(43,36,32,0.6)", marginTop: -10, marginBottom: 16 }}>
          We'll use this to transfer your earnings directly.
        </p>
        <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>Account Holder Name</label>
        <input style={{ ...inputStyle, marginBottom: 14 }} placeholder="As it appears on your passbook" />
        <div style={{ display: "flex", gap: 14, marginBottom: 14 }}>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>Bank Account Number</label>
            <input style={inputStyle} placeholder="Enter account number" />
          </div>
          <div style={{ flex: 1 }}>
            <label style={{ fontSize: 12, color: "rgba(43,36,32,0.55)", display: "block", marginBottom: 6 }}>IFSC / Routing Code</label>
            <input style={inputStyle} placeholder="E.G. HDFC0001234" />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 8,
            alignItems: "flex-start",
            background: "#FEF8F4",
            border: `1px solid rgba(217,98,43,0.15)`,
            borderRadius: 8,
            padding: "10px 12px",
          }}
        >
          <span style={{ fontSize: 15, color: C.primary }}>ⓘ</span>
          <span style={{ fontSize: 12, color: "rgba(43,36,32,0.65)" }}>
            Sol AI: Verified bank accounts receive payments 15% faster on average.
          </span>
        </div>
      </Section>

      {/* Nav buttons */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 24 }}>
        <button
          onClick={onBack}
          style={{
            fontSize: 14,
            color: C.ink,
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          ← Back to Profile
        </button>
        <button
          onClick={onNext}
          style={{
            padding: "12px 28px",
            background: C.primary,
            color: C.white,
            border: "none",
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          Continue to Kitchen →
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 3 — Hygiene Pledge (Kitchen)
// ═══════════════════════════════════════════════════════════════════════════════
function Step3Pledge({
  onNext,
  onBack,
  onSubmit,
  isSubmitting,
  submitError,
}: {
  onNext: () => void;
  onBack: () => void;
  onSubmit: (signedName: string) => void;
  isSubmitting: boolean;
  submitError: string | null;
}) {
  const [name, setName] = useState("");

  return (
    <div>
      <div
        style={{
          background: C.white,
          border: `1px solid rgba(43,36,32,0.08)`,
          borderRadius: 16,
          padding: "40px 36px",
          textAlign: "center",
        }}
      >
        {/* Shield icon */}
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: "50%",
            background: "#FEF0E8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 26,
            margin: "0 auto 20px",
          }}
        >
          🛡️
        </div>

        <h1
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: C.primary,
            fontFamily: "Georgia, serif",
            marginBottom: 20,
          }}
        >
          The Digital Hospitality Oath
        </h1>

        <p style={{ fontSize: 14, color: C.ink, lineHeight: 1.7, marginBottom: 16, maxWidth: 520, margin: "0 auto 16px" }}>
          I solemnly pledge to maintain the highest standards of culinary hygiene, treating every
          kitchen workstation as a sanctuary for health and community wellness.
        </p>
        <p style={{ fontSize: 14, color: C.ink, lineHeight: 1.7, marginBottom: 16, maxWidth: 520, margin: "0 auto 16px" }}>
          I commit to the "Chef's Honor" system: ensuring 100% transparency in ingredient sourcing,
          adhering to rigorous sanitation protocols, and never compromising on the quality of a meal
          that enters another person's home.
        </p>
        <p style={{ fontSize: 14, color: C.ink, lineHeight: 1.7, marginBottom: 28, maxWidth: 520, margin: "0 auto 28px" }}>
          In the spirit of home cooking, I will prioritize safety, cleanliness, and the integrity of
          the SolBites community above all else.
        </p>

        <label style={{ fontSize: 13, color: "rgba(43,36,32,0.6)", display: "block", marginBottom: 10 }}>
          Type your full name to sign the oath
        </label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            ...inputStyle,
            maxWidth: 400,
            margin: "0 auto 20px",
            textAlign: "center",
            fontSize: 15,
          }}
          placeholder="Your full name"
        />

        {/* AI quote */}
        <div
          style={{
            display: "inline-flex",
            gap: 10,
            background: "#FEF8F4",
            border: `1px solid rgba(217,98,43,0.2)`,
            borderRadius: 10,
            padding: "12px 16px",
            maxWidth: 400,
            textAlign: "left",
            margin: "0 auto",
          }}
        >
          <span style={{ color: C.primary, fontSize: 18 }}>✦</span>
          <p style={{ fontSize: 13, color: C.ink, margin: 0, lineHeight: 1.55, fontStyle: "italic" }}>
            "Transparency builds 40% more trust with local diners. Your pledge is the cornerstone of
            your kitchen's reputation."
          </p>
        </div>
      </div>

      {submitError && (
        <p style={{ color: "#C0392B", fontSize: 13, textAlign: "center", marginTop: 16 }}>
          {submitError}
        </p>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28 }}>
        <button
          onClick={onBack}
          style={{
            fontSize: 14,
            color: C.ink,
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          ← Back to Documents
        </button>
        <button
          onClick={() => onSubmit(name)}
          disabled={!name.trim() || isSubmitting}
          style={{
            padding: "12px 28px",
            background: name.trim() ? C.primary : "rgba(217,98,43,0.4)",
            color: C.white,
            border: "none",
            borderRadius: 10,
            fontSize: 14,
            fontWeight: 600,
            cursor: name.trim() && !isSubmitting ? "pointer" : "not-allowed",
            display: "flex",
            alignItems: "center",
            gap: 8,
            transition: "background 0.2s",
          }}
        >
          {isSubmitting ? "Submitting…" : "Sign & Submit →"}
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// STEP 4 — Application Review
// ═══════════════════════════════════════════════════════════════════════════════
function Step4Review() {
  const router = useRouter();

  const timeline = [
    { label: "Application Submitted", sub: "Completed Today", done: true, active: false },
    { label: "Kitchen Visit Pending", sub: "Scheduled within 24–48 hours", done: false, active: true },
    { label: "Tasting Session", sub: "Verify your signature dishes", done: false, active: false },
    { label: "Final Approval", sub: "Ready to start earning", done: false, active: false },
  ];

  return (
    <div>
      <div
        style={{
          background: C.white,
          border: `1px solid rgba(43,36,32,0.08)`,
          borderRadius: 16,
          padding: "40px 36px",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: C.ink,
            marginBottom: 14,
            fontFamily: "Georgia, serif",
          }}
        >
          Application Received!
        </h1>
        <p style={{ fontSize: 14, color: "rgba(43,36,32,0.6)", lineHeight: 1.6, maxWidth: 420, margin: "0 auto 36px" }}>
          We've received your kitchen details and documents. Our team is currently reviewing your
          profile to ensure the highest standards of Digital Hospitality.
        </p>

        {/* Timeline */}
        <div style={{ maxWidth: 340, margin: "0 auto", textAlign: "left" }}>
          {timeline.map((item, i) => (
            <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: i < timeline.length - 1 ? 0 : 0 }}>
              {/* dot + line */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: "50%",
                    background: item.done ? C.primary : item.active ? "transparent" : "transparent",
                    border: item.done ? "none" : item.active ? `2px solid ${C.primary}` : `2px solid rgba(43,36,32,0.2)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 12,
                    color: item.done ? C.white : "transparent",
                    flexShrink: 0,
                  }}
                >
                  {item.done ? "✓" : ""}
                </div>
                {i < timeline.length - 1 && (
                  <div
                    style={{
                      width: 2,
                      height: 40,
                      background: item.done ? C.primary : "rgba(43,36,32,0.12)",
                      margin: "4px 0",
                    }}
                  />
                )}
              </div>
              {/* text */}
              <div style={{ paddingTop: 2, paddingBottom: i < timeline.length - 1 ? 0 : 0 }}>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 600,
                    color: item.done || item.active ? (item.done ? C.primary : C.ink) : "rgba(43,36,32,0.4)",
                    marginBottom: 2,
                  }}
                >
                  {item.label}
                </div>
                <div style={{ fontSize: 12, color: "rgba(43,36,32,0.45)", marginBottom: item.active ? 0 : 16 }}>
                  {item.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => router.push("/chef-dashboard")}
        style={{
          width: "100%",
          marginTop: 24,
          padding: "14px",
          background: C.primary,
          color: C.white,
          border: "none",
          borderRadius: 10,
          fontSize: 15,
          fontWeight: 600,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        Go to Dashboard →
      </button>
      <p style={{ textAlign: "center", fontSize: 13, color: "rgba(43,36,32,0.5)", marginTop: 12 }}>
        You can still explore your dashboard and set up your menu while we verify you.
      </p>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// FOOTER
// ═══════════════════════════════════════════════════════════════════════════════
function Footer() {
  return (
    <footer
      style={{
        borderTop: `1px solid rgba(43,36,32,0.1)`,
        padding: "20px 32px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 60,
        background: C.white,
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>SolBites</span>
      <div style={{ display: "flex", gap: 24 }}>
        {["Privacy Policy", "Terms of Service", "Sustainability"].map((item) => (
          <a key={item} href="#" style={{ fontSize: 13, color: "rgba(43,36,32,0.5)", textDecoration: "none" }}>
            {item}
          </a>
        ))}
      </div>
      <span style={{ fontSize: 12, color: "rgba(43,36,32,0.4)" }}>© 2026 SolBites Digital Hospitality.</span>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT PAGE
// ═══════════════════════════════════════════════════════════════════════════════
export default function ChefOnboardingPage() {
  const router = useRouter();
  const user = useUserStore((s) => s.user);
  const setUser = useUserStore((s) => s.setUser);

  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState("");
  const [kitchenName, setKitchenName] = useState("");
  const [cuisineType, setCuisineType] = useState("");
  const [capacity, setCapacity] = useState(10);
  const [fssaiNumber, setFssaiNumber] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!user) {
      setSubmitError("You need to be signed in to submit this application.");
      return;
    }
    if (!kitchenName.trim()) {
      setSubmitError("Add a kitchen name in Step 1 before submitting.");
      setStep(1);
      return;
    }

    setSubmitError(null);
    setIsSubmitting(true);

    const supabase = createClient();

    // Elevate this account to CHEF. Note: the RLS policy lets a user update
    // their own `role` column, but a database trigger (see
    // supabase/migrations/0006_prevent_role_escalation.sql) blocks anyone
    // from setting themselves to ADMIN this way — CONSUMER <-> CHEF is the
    // only self-service transition allowed.
    const { error: roleError } = await supabase
      .from("users")
      .update({ role: "CHEF" })
      .eq("auth_id", user.authId);

    if (roleError) {
      setSubmitError(roleError.message);
      setIsSubmitting(false);
      return;
    }

    const { error: chefError } = await supabase.from("chef_profiles").insert({
      user_id: user.userId,
      kitchen_name: kitchenName,
      cuisine_type: cuisineType || null,
      fssai_number: fssaiNumber || null,
      kyc_status: "PENDING",
      daily_capacity: capacity,
      is_active: true,
    });

    if (chefError) {
      setSubmitError(chefError.message);
      setIsSubmitting(false);
      return;
    }

    setUser({ ...user, role: "CHEF" });
    setIsSubmitting(false);
    setStep(4);
  };

  const STEP_TITLES: Record<number, { sub: string; title: string }> = {
    1: { sub: "STEP 1 OF 4", title: "Profile Details" },
    2: { sub: "STEP 2 OF 4", title: "Required Documents" },
    3: { sub: "STEP 3 OF 4", title: "Hygiene Pledge" },
    4: { sub: "STEP 4 OF 4", title: "Application Review" },
  };

  return (
    <div style={{ minHeight: "100vh", background: C.cream, fontFamily: "'Inter', 'Google Sans', sans-serif" }}>
      <TopBar step={step} onSave={() => alert("Progress saved!")} />

      <main style={{ maxWidth: 680, margin: "0 auto", padding: "40px 24px 0" }}>
        {/* Step heading */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: C.primary, letterSpacing: "0.08em", marginBottom: 4 }}>
            {STEP_TITLES[step].sub}
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.ink, marginBottom: 24 }}>
            {STEP_TITLES[step].title}
          </div>
        </div>

        <StepBar current={step} />

        {step === 1 && (
          <Step1Profile
            onNext={() => setStep(2)}
            fullName={fullName}
            setFullName={setFullName}
            kitchenName={kitchenName}
            setKitchenName={setKitchenName}
            cuisineType={cuisineType}
            setCuisineType={setCuisineType}
            capacity={capacity}
            setCapacity={setCapacity}
          />
        )}
        {step === 2 && (
          <Step2Documents
            onNext={() => setStep(3)}
            onBack={() => setStep(1)}
            fssaiNumber={fssaiNumber}
            setFssaiNumber={setFssaiNumber}
          />
        )}
        {step === 3 && (
          <Step3Pledge
            onNext={() => setStep(4)}
            onBack={() => setStep(2)}
            onSubmit={handleSubmit}
            isSubmitting={isSubmitting}
            submitError={submitError}
          />
        )}
        {step === 4 && <Step4Review />}
      </main>

      <Footer />
    </div>
  );
}
