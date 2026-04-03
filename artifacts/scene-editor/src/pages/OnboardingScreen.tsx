import { useState } from "react";

interface UserProfile {
  nicho: string;
  estilo: string;
  formato: string;
}

interface Props {
  onComplete: (profile: UserProfile) => void;
}

const ESTILOS = [
  { value: "humor", label: "Humor", icon: "sentiment_very_satisfied", desc: "Conteúdo leve, engraçado e compartilhável" },
  { value: "educativo", label: "Educativo", icon: "school", desc: "Ensina algo valioso e prático" },
  { value: "react", label: "React", icon: "record_voice_over", desc: "Reage a tendências e situações" },
  { value: "bastidores", label: "Bastidores", icon: "videocam", desc: "Mostra o processo e a realidade" },
];

const FORMATOS = [
  {
    value: "aparecer",
    label: "Apareço na câmera",
    icon: "face",
    desc: "Você fala diretamente para a câmera. Conexão direta com o público.",
    color: "#b6a0ff",
    bg: "rgba(182,160,255,0.12)",
    border: "rgba(182,160,255,0.35)",
  },
  {
    value: "narrado",
    label: "Vídeo narrado",
    icon: "mic",
    desc: "Sua voz conduz o vídeo com imagens, screencasts ou b-roll.",
    color: "#00e3fd",
    bg: "rgba(0,227,253,0.10)",
    border: "rgba(0,227,253,0.30)",
  },
];

const NICHO_SUGESTOES = [
  "Marketing digital",
  "Finanças pessoais",
  "Fitness e saúde",
  "Empreendedorismo",
  "Tecnologia",
  "Gastronomia",
  "Moda e estilo",
  "Educação",
  "Beleza",
  "Imóveis",
];

export default function OnboardingScreen({ onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [nicho, setNicho] = useState("");
  const [nichoCustom, setNichoCustom] = useState("");
  const [estilo, setEstilo] = useState("");
  const [formato, setFormato] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const nichoFinal = nicho === "__custom__" ? nichoCustom : nicho;
  const canNext0 = nichoFinal.trim().length > 0;
  const canNext1 = !!estilo;
  const canFinish = !!formato;

  async function handleFinish() {
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nicho: nichoFinal.trim(), estilo, formato }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Erro ao salvar perfil.");
      onComplete({ nicho: nichoFinal.trim(), estilo, formato });
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Erro ao salvar. Tente novamente.");
      setSaving(false);
    }
  }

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
        justifyContent: "flex-start",
        padding: "0 16px 48px",
      }}
    >
      {/* Top bar */}
      <div style={{ width: "100%", maxWidth: "480px", paddingTop: "48px" }}>
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "32px" }}>
          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #b6a0ff, #7e51ff)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: "18px", color: "#000", fontVariationSettings: "'FILL' 1" }}>
              movie_creation
            </span>
          </div>
          <span style={{ fontWeight: 800, fontSize: "16px", color: "#b6a0ff", letterSpacing: "-0.02em" }}>
            Editar Cena
          </span>
        </div>

        {/* Progress */}
        <div style={{ display: "flex", gap: "6px", marginBottom: "32px" }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                height: "4px",
                flex: 1,
                borderRadius: "2px",
                background: i <= step ? "#b6a0ff" : "rgba(72,72,72,0.40)",
                transition: "background 0.3s ease",
              }}
            />
          ))}
        </div>

        {/* ── STEP 0: NICHO ── */}
        {step === 0 && (
          <div style={{ animation: "fadeIn 0.35s ease" }}>
            <p style={{ fontSize: "12px", color: "#ababab", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, margin: "0 0 8px" }}>
              Passo 1 de 3
            </p>
            <h2 style={{ fontSize: "22px", fontWeight: 800, margin: "0 0 6px", letterSpacing: "-0.03em" }}>
              Qual é o seu nicho?
            </h2>
            <p style={{ fontSize: "14px", color: "#ababab", margin: "0 0 24px", lineHeight: 1.5 }}>
              Isso ajuda a IA a gerar roteiros com exemplos e linguagem do seu mercado.
            </p>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "16px" }}>
              {NICHO_SUGESTOES.map((s) => {
                const selected = nicho === s;
                return (
                  <button
                    key={s}
                    onClick={() => { setNicho(s); setNichoCustom(""); }}
                    style={{
                      padding: "8px 14px",
                      borderRadius: "8px",
                      border: `1.5px solid ${selected ? "#b6a0ff" : "rgba(72,72,72,0.35)"}`,
                      background: selected ? "rgba(182,160,255,0.18)" : "#131313",
                      color: selected ? "#b6a0ff" : "#c8c8c8",
                      fontWeight: selected ? 700 : 400,
                      fontSize: "13px",
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {s}
                  </button>
                );
              })}
              <button
                onClick={() => setNicho("__custom__")}
                style={{
                  padding: "8px 14px",
                  borderRadius: "8px",
                  border: `1.5px solid ${nicho === "__custom__" ? "#00e3fd" : "rgba(72,72,72,0.35)"}`,
                  background: nicho === "__custom__" ? "rgba(0,227,253,0.12)" : "#131313",
                  color: nicho === "__custom__" ? "#00e3fd" : "#ababab",
                  fontWeight: nicho === "__custom__" ? 700 : 400,
                  fontSize: "13px",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "14px" }}>add</span>
                Outro
              </button>
            </div>

            {nicho === "__custom__" && (
              <input
                autoFocus
                value={nichoCustom}
                onChange={(e) => setNichoCustom(e.target.value)}
                placeholder="Digite seu nicho..."
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  background: "#131313",
                  border: "1.5px solid rgba(182,160,255,0.40)",
                  borderRadius: "8px",
                  color: "#fff",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  padding: "12px 14px",
                  outline: "none",
                  marginBottom: "16px",
                }}
              />
            )}

            <button
              onClick={() => setStep(1)}
              disabled={!canNext0}
              style={nextBtnStyle(!canNext0)}
            >
              Continuar
              <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_forward</span>
            </button>
          </div>
        )}

        {/* ── STEP 1: ESTILO ── */}
        {step === 1 && (
          <div style={{ animation: "fadeIn 0.35s ease" }}>
            <p style={{ fontSize: "12px", color: "#ababab", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, margin: "0 0 8px" }}>
              Passo 2 de 3
            </p>
            <h2 style={{ fontSize: "22px", fontWeight: 800, margin: "0 0 6px", letterSpacing: "-0.03em" }}>
              Qual seu estilo de conteúdo?
            </h2>
            <p style={{ fontSize: "14px", color: "#ababab", margin: "0 0 24px", lineHeight: 1.5 }}>
              A IA vai adaptar o tom e a linguagem dos roteiros ao seu estilo.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
              {ESTILOS.map((e) => {
                const sel = estilo === e.value;
                return (
                  <button
                    key={e.value}
                    onClick={() => setEstilo(e.value)}
                    style={{
                      background: sel ? "rgba(182,160,255,0.14)" : "#131313",
                      border: `1.5px solid ${sel ? "#b6a0ff" : "rgba(72,72,72,0.22)"}`,
                      borderRadius: "12px",
                      padding: "14px 16px",
                      cursor: "pointer",
                      textAlign: "left",
                      display: "flex",
                      alignItems: "center",
                      gap: "14px",
                      transition: "all 0.15s ease",
                      boxShadow: sel ? "0 0 16px rgba(182,160,255,0.18)" : "none",
                    }}
                  >
                    <div
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "9px",
                        background: sel ? "rgba(182,160,255,0.25)" : "rgba(72,72,72,0.22)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <span className="material-symbols-outlined" style={{ fontSize: "18px", color: sel ? "#b6a0ff" : "#ababab", fontVariationSettings: "'FILL' 1" }}>
                        {e.icon}
                      </span>
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: "14px", fontWeight: 700, margin: "0 0 2px", color: sel ? "#b6a0ff" : "#fff" }}>{e.label}</p>
                      <p style={{ fontSize: "12px", color: "#ababab", margin: 0 }}>{e.desc}</p>
                    </div>
                    {sel && (
                      <span className="material-symbols-outlined" style={{ fontSize: "18px", color: "#b6a0ff", fontVariationSettings: "'FILL' 1", flexShrink: 0 }}>
                        check_circle
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setStep(0)} style={backBtnStyle}>
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_back</span>
              </button>
              <button onClick={() => setStep(2)} disabled={!canNext1} style={{ ...nextBtnStyle(!canNext1), flex: 1 }}>
                Continuar
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 2: FORMATO ── */}
        {step === 2 && (
          <div style={{ animation: "fadeIn 0.35s ease" }}>
            <p style={{ fontSize: "12px", color: "#ababab", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, margin: "0 0 8px" }}>
              Passo 3 de 3
            </p>
            <h2 style={{ fontSize: "22px", fontWeight: 800, margin: "0 0 6px", letterSpacing: "-0.03em" }}>
              Você prefere aparecer ou narrar?
            </h2>
            <p style={{ fontSize: "14px", color: "#ababab", margin: "0 0 24px", lineHeight: 1.5 }}>
              Isso afeta as instruções de câmera e o estilo visual dos seus roteiros.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
              {FORMATOS.map((f) => {
                const sel = formato === f.value;
                return (
                  <button
                    key={f.value}
                    onClick={() => setFormato(f.value)}
                    style={{
                      background: sel ? f.bg : "#131313",
                      border: `1.5px solid ${sel ? f.color : "rgba(72,72,72,0.22)"}`,
                      borderRadius: "14px",
                      padding: "20px",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.18s ease",
                      boxShadow: sel ? `0 0 20px ${f.color}22` : "none",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
                      <span className="material-symbols-outlined" style={{ fontSize: "22px", color: sel ? f.color : "#ababab", fontVariationSettings: "'FILL' 1" }}>
                        {f.icon}
                      </span>
                      <span style={{ fontSize: "16px", fontWeight: 800, color: sel ? f.color : "#fff" }}>{f.label}</span>
                      {sel && (
                        <span className="material-symbols-outlined" style={{ marginLeft: "auto", fontSize: "18px", color: f.color, fontVariationSettings: "'FILL' 1" }}>
                          check_circle
                        </span>
                      )}
                    </div>
                    <p style={{ fontSize: "13px", color: "#ababab", margin: 0, lineHeight: 1.5 }}>{f.desc}</p>
                  </button>
                );
              })}
            </div>

            {error && (
              <div style={{ background: "rgba(167,1,56,0.18)", border: "1px solid rgba(255,110,132,0.30)", borderRadius: "8px", padding: "10px 14px", color: "#ff6e84", fontSize: "13px", marginBottom: "16px" }}>
                {error}
              </div>
            )}

            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => setStep(1)} style={backBtnStyle}>
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>arrow_back</span>
              </button>
              <button
                onClick={handleFinish}
                disabled={!canFinish || saving}
                style={{
                  ...nextBtnStyle(!canFinish || saving),
                  flex: 1,
                  background: canFinish && !saving
                    ? "linear-gradient(135deg, #b6a0ff 0%, #7e51ff 100%)"
                    : "rgba(182,160,255,0.15)",
                }}
              >
                {saving ? (
                  <>
                    <div style={{ width: "16px", height: "16px", border: "2px solid rgba(0,0,0,0.2)", borderTop: "2px solid #000", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
                    Salvando...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined" style={{ fontSize: "18px", fontVariationSettings: "'FILL' 1" }}>rocket_launch</span>
                    Começar a criar
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

const backBtnStyle: React.CSSProperties = {
  width: "48px",
  height: "52px",
  background: "rgba(72,72,72,0.15)",
  border: "1.5px solid rgba(72,72,72,0.30)",
  borderRadius: "10px",
  color: "#ababab",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  transition: "background 0.15s",
};

function nextBtnStyle(disabled: boolean): React.CSSProperties {
  return {
    height: "52px",
    background: disabled ? "rgba(182,160,255,0.12)" : "linear-gradient(135deg, #b6a0ff 0%, #7e51ff 100%)",
    border: "none",
    borderRadius: "10px",
    color: disabled ? "#ababab" : "#000",
    fontWeight: 800,
    fontSize: "15px",
    cursor: disabled ? "not-allowed" : "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    transition: "all 0.2s",
    width: "100%",
    letterSpacing: "-0.01em",
  };
}
