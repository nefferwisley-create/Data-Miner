import { useLocation } from "wouter";

const basePath = (import.meta.env.BASE_URL as string).replace(/\/$/, "");

export default function LandingPage() {
  const [, navigate] = useLocation();

  return (
    <div
      style={{
        background: "#0e0e0e",
        minHeight: "100dvh",
        color: "#fff",
        fontFamily: "'Inter', sans-serif",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Neon background glow */}
      <div style={{
        position: "fixed",
        top: "-120px",
        left: "50%",
        transform: "translateX(-50%)",
        width: "600px",
        height: "400px",
        background: "radial-gradient(ellipse at center, rgba(182,160,255,0.12) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "fixed",
        bottom: "-80px",
        right: "-80px",
        width: "400px",
        height: "300px",
        background: "radial-gradient(ellipse at center, rgba(0,227,253,0.08) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Header */}
      <header
        style={{
          width: "100%",
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxSizing: "border-box",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "30px",
              height: "30px",
              borderRadius: "7px",
              background: "linear-gradient(135deg, #b6a0ff, #7e51ff)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "17px", color: "#000", fontVariationSettings: "'FILL' 1" }}>
              movie_creation
            </span>
          </div>
          <span style={{ fontWeight: 800, fontSize: "15px", color: "#b6a0ff", letterSpacing: "-0.02em" }}>
            Editar Cena
          </span>
        </div>
        <button
          onClick={() => navigate("/sign-in")}
          style={{
            background: "rgba(182,160,255,0.12)",
            border: "1px solid rgba(182,160,255,0.30)",
            borderRadius: "8px",
            color: "#b6a0ff",
            fontWeight: 700,
            fontSize: "13px",
            padding: "8px 18px",
            cursor: "pointer",
            transition: "all 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(182,160,255,0.22)")}
          onMouseLeave={e => (e.currentTarget.style.background = "rgba(182,160,255,0.12)")}
        >
          Entrar
        </button>
      </header>

      {/* Hero */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "40px 24px",
          maxWidth: "540px",
          margin: "0 auto",
          position: "relative",
          zIndex: 10,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            background: "rgba(0,227,253,0.10)",
            border: "1px solid rgba(0,227,253,0.25)",
            borderRadius: "20px",
            padding: "5px 14px",
            fontSize: "11px",
            fontWeight: 700,
            color: "#00e3fd",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            marginBottom: "24px",
          }}
        >
          <span className="material-symbols-outlined" style={{ fontSize: "13px", fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          IA para criadores de conteúdo
        </div>

        <h1
          style={{
            fontSize: "clamp(32px, 8vw, 48px)",
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: "-0.04em",
            margin: "0 0 16px",
          }}
        >
          Roteiros que{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #b6a0ff 0%, #00e3fd 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            prendem
          </span>{" "}
          nos primeiros 2 segundos
        </h1>

        <p
          style={{
            fontSize: "16px",
            color: "#ababab",
            lineHeight: 1.6,
            margin: "0 0 36px",
            maxWidth: "420px",
          }}
        >
          Gere ganchos de Controvérsia, Curiosidade e Plot Twist com direção visual neon — personalizados para o seu nicho.
        </p>

        <button
          onClick={() => navigate("/sign-up")}
          style={{
            height: "56px",
            padding: "0 32px",
            background: "linear-gradient(135deg, #b6a0ff 0%, #7e51ff 100%)",
            border: "none",
            borderRadius: "12px",
            color: "#000",
            fontWeight: 800,
            fontSize: "16px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            boxShadow: "0 0 32px rgba(182,160,255,0.35)",
            transition: "all 0.2s",
            letterSpacing: "-0.01em",
          }}
          onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 48px rgba(182,160,255,0.50)")}
          onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 0 32px rgba(182,160,255,0.35)")}
        >
          <span className="material-symbols-outlined" style={{ fontSize: "20px", fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
          Começar Grátis
        </button>

        <p style={{ fontSize: "12px", color: "#555", marginTop: "14px" }}>
          Sem cartão de crédito · Personalizado para o seu nicho
        </p>
      </main>

      {/* Feature chips */}
      <div
        style={{
          width: "100%",
          padding: "0 24px 48px",
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          justifyContent: "center",
          maxWidth: "540px",
          margin: "0 auto",
          position: "relative",
          zIndex: 10,
        }}
      >
        {[
          { icon: "bolt", label: "Ganchos Virais", color: "#ff6e84" },
          { icon: "theaters", label: "Visual Storytelling", color: "#b6a0ff" },
          { icon: "flare", label: "Direção Neon", color: "#00e3fd" },
          { icon: "person_pin", label: "IA Personalizada", color: "#b6a0ff" },
        ].map((f) => (
          <div
            key={f.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              background: "#131313",
              border: "1px solid rgba(72,72,72,0.25)",
              borderRadius: "8px",
              padding: "8px 14px",
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "15px", color: f.color, fontVariationSettings: "'FILL' 1" }}>
              {f.icon}
            </span>
            <span style={{ fontSize: "13px", color: "#c8c8c8", fontWeight: 600 }}>{f.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
