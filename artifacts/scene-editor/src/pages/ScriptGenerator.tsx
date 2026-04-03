import { useState } from "react";

interface Hook {
  tipo: "CONTROVERSIA" | "CURIOSIDADE" | "PLOT TWIST";
  gancho: string;
  por_que_funciona: string;
}

interface Cena {
  tempo: string;
  fala: string;
  corte: string;
  neon: string;
  camera: string;
}

type Step = "input" | "hooks" | "script";

interface ScriptGeneratorProps {
  onBack: () => void;
}

const HOOK_CONFIG: Record<string, { label: string; icon: string; color: string; bg: string; border: string }> = {
  CONTROVERSIA: {
    label: "Controvérsia",
    icon: "bolt",
    color: "#ff6e84",
    bg: "rgba(167,1,56,0.18)",
    border: "rgba(255,110,132,0.35)",
  },
  CURIOSIDADE: {
    label: "Curiosidade",
    icon: "lightbulb",
    color: "#00e3fd",
    bg: "rgba(0,227,253,0.12)",
    border: "rgba(0,227,253,0.35)",
  },
  "PLOT TWIST": {
    label: "Plot Twist",
    icon: "shuffle",
    color: "#b6a0ff",
    bg: "rgba(182,160,255,0.14)",
    border: "rgba(182,160,255,0.35)",
  },
};

function Spinner({ color = "#b6a0ff" }: { color?: string }) {
  return (
    <div
      style={{
        width: "16px",
        height: "16px",
        border: `2px solid ${color}33`,
        borderTop: `2px solid ${color}`,
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
        flexShrink: 0,
      }}
    />
  );
}

export default function ScriptGenerator({ onBack }: ScriptGeneratorProps) {
  const [step, setStep] = useState<Step>("input");
  const [tema, setTema] = useState("");
  const [hooks, setHooks] = useState<Hook[]>([]);
  const [selectedHook, setSelectedHook] = useState<Hook | null>(null);
  const [roteiro, setRoteiro] = useState("");
  const [cenas, setCenas] = useState<Cena[]>([]);
  const [loadingHooks, setLoadingHooks] = useState(false);
  const [loadingScript, setLoadingScript] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleGenerateHooks() {
    if (!tema.trim()) return;
    setLoadingHooks(true);
    setError("");
    setHooks([]);
    setSelectedHook(null);
    try {
      const res = await fetch("/api/scripts/hooks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tema }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Erro desconhecido");
      if (!data.hooks || data.hooks.length === 0) throw new Error("Nenhum gancho retornado.");
      setHooks(data.hooks);
      setStep("hooks");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Erro ao gerar ganchos.");
    } finally {
      setLoadingHooks(false);
    }
  }

  async function handleGenerateScript() {
    setLoadingScript(true);
    setError("");
    setRoteiro("");
    setCenas([]);
    try {
      const res = await fetch("/api/scripts/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tema, ganchoEscolhido: selectedHook?.gancho }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Erro desconhecido");
      setRoteiro(data.roteiro ?? "");
      setCenas(Array.isArray(data.cenas) ? data.cenas : []);
      setStep("script");
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Erro ao gerar roteiro.");
    } finally {
      setLoadingScript(false);
    }
  }

  function handleCopy() {
    const fullText = [
      roteiro,
      "",
      "── VISUAL STORYTELLING ──",
      ...cenas.map(
        (c) =>
          `[${c.tempo}] ${c.fala}\n  Corte: ${c.corte}\n  Neon: ${c.neon}\n  Camera: ${c.camera}`
      ),
    ].join("\n");
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleReset() {
    setStep("input");
    setTema("");
    setHooks([]);
    setSelectedHook(null);
    setRoteiro("");
    setCenas([]);
    setError("");
  }

  function handleBackToHooks() {
    setStep("hooks");
    setRoteiro("");
    setCenas([]);
    setError("");
  }

  return (
    <div
      style={{
        background: "#0e0e0e",
        color: "#fff",
        fontFamily: "'Inter', sans-serif",
        minHeight: "100dvh",
        paddingBottom: "6rem",
      }}
    >
      {/* Header */}
      <header
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 50,
          background: "rgba(19,19,19,0.65)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          borderBottom: "1px solid rgba(72,72,72,0.15)",
          boxShadow: "0 8px 32px rgba(182,160,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 24px",
          height: "64px",
        }}
      >
        <button
          onClick={step === "script" ? handleBackToHooks : step === "hooks" ? () => setStep("input") : onBack}
          style={{
            color: "#b6a0ff",
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            transition: "color 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "#00e3fd")}
          onMouseLeave={e => (e.currentTarget.style.color = "#b6a0ff")}
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>

        <h1 style={{ color: "#b6a0ff", fontWeight: 700, fontSize: "17px", margin: 0, letterSpacing: "-0.02em" }}>
          {step === "input" && "Gerador de Roteiros"}
          {step === "hooks" && "Escolha o Gancho"}
          {step === "script" && "Roteiro + Visual"}
        </h1>

        {/* Step indicator */}
        <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
          {(["input", "hooks", "script"] as Step[]).map((s, i) => (
            <div
              key={s}
              style={{
                width: step === s ? "18px" : "6px",
                height: "6px",
                borderRadius: "3px",
                background: step === s ? "#b6a0ff" : i < ["input", "hooks", "script"].indexOf(step) ? "rgba(182,160,255,0.5)" : "rgba(72,72,72,0.5)",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </header>

      <main
        style={{
          paddingTop: "80px",
          paddingLeft: "16px",
          paddingRight: "16px",
          maxWidth: "672px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >

        {/* ── STEP 1: INPUT ── */}
        {step === "input" && (
          <>
            <div style={{ paddingTop: "8px" }}>
              <p style={{ fontSize: "12px", color: "#ababab", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, margin: 0 }}>
                Passo 1 · Brainstorm de Ganchos
              </p>
              <p style={{ fontSize: "14px", color: "#ffffff", marginTop: "6px", lineHeight: 1.6, marginBottom: 0 }}>
                Digite o tema e gere 3 opções de gancho (Controvérsia, Curiosidade e Plot Twist) para você escolher o melhor.
              </p>
            </div>

            <div
              style={{
                background: "#131313",
                borderRadius: "12px",
                border: "1px solid rgba(72,72,72,0.20)",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "12px",
              }}
            >
              <label style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "#ababab" }}>
                Tema do vídeo
              </label>
              <textarea
                value={tema}
                onChange={e => setTema(e.target.value)}
                placeholder="Ex: tráfego pago para pequenos negócios, como dobrar sua receita em 30 dias..."
                rows={3}
                style={{
                  background: "#0e0e0e",
                  border: "1px solid rgba(72,72,72,0.40)",
                  borderRadius: "8px",
                  color: "#fff",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "14px",
                  padding: "12px",
                  resize: "none",
                  outline: "none",
                  width: "100%",
                  boxSizing: "border-box",
                  lineHeight: 1.5,
                  transition: "border-color 0.2s",
                }}
                onFocus={e => (e.currentTarget.style.borderColor = "rgba(182,160,255,0.50)")}
                onBlur={e => (e.currentTarget.style.borderColor = "rgba(72,72,72,0.40)")}
                onKeyDown={e => {
                  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleGenerateHooks();
                }}
              />

              <button
                onClick={handleGenerateHooks}
                disabled={loadingHooks || !tema.trim()}
                style={{
                  width: "100%",
                  height: "50px",
                  background: loadingHooks || !tema.trim()
                    ? "rgba(182,160,255,0.15)"
                    : "linear-gradient(135deg, #b6a0ff 0%, #7e51ff 100%)",
                  border: "none",
                  borderRadius: "10px",
                  color: loadingHooks || !tema.trim() ? "#ababab" : "#000",
                  fontWeight: 700,
                  fontSize: "14px",
                  cursor: loadingHooks || !tema.trim() ? "not-allowed" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  transition: "all 0.2s",
                  letterSpacing: "-0.01em",
                }}
              >
                {loadingHooks ? (
                  <>
                    <Spinner color="#b6a0ff" />
                    Gerando ganchos...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined" style={{ fontSize: "18px", fontVariationSettings: "'FILL' 1" }}>
                      tips_and_updates
                    </span>
                    Gerar Opções de Ganchos
                  </>
                )}
              </button>
            </div>

            {error && <ErrorBox message={error} />}
          </>
        )}

        {/* ── STEP 2: HOOK SELECTION ── */}
        {step === "hooks" && (
          <>
            <div style={{ paddingTop: "8px" }}>
              <p style={{ fontSize: "12px", color: "#ababab", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, margin: 0 }}>
                Passo 2 · Escolha o Gancho
              </p>
              <p style={{ fontSize: "14px", color: "#ffffff", marginTop: "6px", lineHeight: 1.6, marginBottom: 0 }}>
                Cada um prende a atenção de um jeito diferente. Toque para selecionar e depois gere o roteiro completo com Visual Storytelling.
              </p>
            </div>

            {/* Tema chip */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                background: "rgba(182,160,255,0.10)",
                border: "1px solid rgba(182,160,255,0.20)",
                borderRadius: "8px",
                padding: "6px 12px",
                alignSelf: "flex-start",
              }}
            >
              <span className="material-symbols-outlined" style={{ fontSize: "14px", color: "#b6a0ff" }}>topic</span>
              <span style={{ fontSize: "13px", color: "#b6a0ff", fontWeight: 600 }}>{tema}</span>
            </div>

            {/* Hook cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {hooks.map((hook) => {
                const cfg = HOOK_CONFIG[hook.tipo] ?? HOOK_CONFIG["CONTROVERSIA"];
                const isSelected = selectedHook?.tipo === hook.tipo;
                return (
                  <button
                    key={hook.tipo}
                    onClick={() => setSelectedHook(isSelected ? null : hook)}
                    style={{
                      background: isSelected ? cfg.bg : "#131313",
                      border: `1.5px solid ${isSelected ? cfg.color : "rgba(72,72,72,0.22)"}`,
                      borderRadius: "14px",
                      padding: "16px",
                      cursor: "pointer",
                      textAlign: "left",
                      transition: "all 0.2s ease",
                      position: "relative",
                      boxShadow: isSelected ? `0 0 20px ${cfg.color}22` : "none",
                    }}
                  >
                    {/* Type badge */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                      <div
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "7px",
                          background: cfg.bg,
                          border: `1px solid ${cfg.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <span className="material-symbols-outlined" style={{ fontSize: "15px", color: cfg.color, fontVariationSettings: "'FILL' 1" }}>
                          {cfg.icon}
                        </span>
                      </div>
                      <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.10em", color: cfg.color }}>
                        {cfg.label}
                      </span>
                      {isSelected && (
                        <span
                          className="material-symbols-outlined"
                          style={{ marginLeft: "auto", fontSize: "18px", color: cfg.color, fontVariationSettings: "'FILL' 1" }}
                        >
                          check_circle
                        </span>
                      )}
                    </div>

                    {/* Hook text */}
                    <p style={{ fontSize: "15px", color: "#ffffff", fontWeight: 600, lineHeight: 1.55, margin: "0 0 8px" }}>
                      "{hook.gancho}"
                    </p>

                    {/* Why it works */}
                    <p style={{ fontSize: "12px", color: "#ababab", margin: 0, lineHeight: 1.5 }}>
                      <span style={{ color: cfg.color, fontWeight: 700 }}>Por que funciona: </span>
                      {hook.por_que_funciona}
                    </p>
                  </button>
                );
              })}
            </div>

            {error && <ErrorBox message={error} />}

            {/* Generate button */}
            <button
              onClick={handleGenerateScript}
              disabled={!selectedHook || loadingScript}
              style={{
                width: "100%",
                height: "54px",
                background: !selectedHook || loadingScript
                  ? "rgba(0,227,253,0.10)"
                  : "linear-gradient(135deg, #00e3fd 0%, #0099b8 100%)",
                border: !selectedHook || loadingScript ? "1px solid rgba(0,227,253,0.20)" : "none",
                borderRadius: "12px",
                color: !selectedHook || loadingScript ? "rgba(0,227,253,0.45)" : "#000",
                fontWeight: 800,
                fontSize: "14px",
                cursor: !selectedHook || loadingScript ? "not-allowed" : "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all 0.2s",
                letterSpacing: "-0.01em",
                boxShadow: selectedHook && !loadingScript ? "0 0 24px rgba(0,227,253,0.30)" : "none",
              }}
            >
              {loadingScript ? (
                <>
                  <Spinner color="#00e3fd" />
                  Gerando roteiro + visual...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined" style={{ fontSize: "18px", fontVariationSettings: "'FILL' 1" }}>
                    movie_creation
                  </span>
                  Gerar Roteiro com Visual Storytelling
                </>
              )}
            </button>
          </>
        )}

        {/* ── STEP 3: SCRIPT + VISUAL ── */}
        {step === "script" && (
          <>
            <div style={{ paddingTop: "8px" }}>
              <p style={{ fontSize: "12px", color: "#ababab", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 700, margin: 0 }}>
                Passo 3 · Roteiro + Visual Storytelling
              </p>
            </div>

            {/* Selected hook chip */}
            {selectedHook && (() => {
              const cfg = HOOK_CONFIG[selectedHook.tipo];
              return (
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "10px",
                    background: cfg.bg,
                    border: `1px solid ${cfg.border}`,
                    borderRadius: "10px",
                    padding: "12px 14px",
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: "16px", color: cfg.color, marginTop: "2px", fontVariationSettings: "'FILL' 1" }}>
                    {cfg.icon}
                  </span>
                  <div>
                    <p style={{ fontSize: "10px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.10em", color: cfg.color, margin: "0 0 3px" }}>
                      Gancho {cfg.label} escolhido
                    </p>
                    <p style={{ fontSize: "13px", color: "#ffffff", margin: 0, fontWeight: 600, lineHeight: 1.5 }}>
                      "{selectedHook.gancho}"
                    </p>
                  </div>
                </div>
              );
            })()}

            {/* Roteiro */}
            {roteiro && (
              <div
                style={{
                  background: "#131313",
                  border: "1px solid rgba(182,160,255,0.20)",
                  borderRadius: "14px",
                  padding: "20px",
                  animation: "fadeIn 0.4s ease",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                  <span className="material-symbols-outlined" style={{ color: "#b6a0ff", fontSize: "18px", fontVariationSettings: "'FILL' 1" }}>
                    movie_edit
                  </span>
                  <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.12em", color: "#b6a0ff" }}>
                    Roteiro Completo
                  </span>
                </div>
                <div style={{ fontSize: "14px", lineHeight: 1.75, color: "#e0e0e0", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                  {roteiro}
                </div>
              </div>
            )}

            {/* Visual Storytelling */}
            {cenas.length > 0 && (
              <div
                style={{
                  background: "#131313",
                  border: "1px solid rgba(0,227,253,0.20)",
                  borderRadius: "14px",
                  padding: "20px",
                  animation: "fadeIn 0.5s ease 0.1s both",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "16px" }}>
                  <span className="material-symbols-outlined" style={{ color: "#00e3fd", fontSize: "18px", fontVariationSettings: "'FILL' 1" }}>
                    theaters
                  </span>
                  <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.12em", color: "#00e3fd" }}>
                    Visual Storytelling · Direção de Cena
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {cenas.map((cena, i) => (
                    <div
                      key={i}
                      style={{
                        background: "#0e0e0e",
                        border: "1px solid rgba(72,72,72,0.22)",
                        borderRadius: "10px",
                        overflow: "hidden",
                        animation: `fadeIn 0.35s ease ${0.05 * i}s both`,
                      }}
                    >
                      {/* Cena header */}
                      <div
                        style={{
                          background: "rgba(0,227,253,0.07)",
                          borderBottom: "1px solid rgba(0,227,253,0.12)",
                          padding: "8px 14px",
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <span
                          style={{
                            background: "rgba(0,227,253,0.18)",
                            border: "1px solid rgba(0,227,253,0.30)",
                            borderRadius: "5px",
                            padding: "2px 8px",
                            fontSize: "11px",
                            fontWeight: 800,
                            color: "#00e3fd",
                            letterSpacing: "0.06em",
                            flexShrink: 0,
                          }}
                        >
                          {cena.tempo}
                        </span>
                        <p style={{ fontSize: "13px", color: "#fff", fontWeight: 600, margin: 0, lineHeight: 1.4 }}>
                          {cena.fala}
                        </p>
                      </div>

                      {/* Diretrizes */}
                      <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: "7px" }}>
                        <VisualRow icon="content_cut" label="Corte" value={cena.corte} color="#ff6e84" />
                        <VisualRow icon="flare" label="Neon" value={cena.neon} color="#b6a0ff" />
                        <VisualRow icon="videocam" label="Câmera" value={cena.camera} color="#00e3fd" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {error && <ErrorBox message={error} />}

            {/* Actions */}
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={handleCopy}
                style={{
                  flex: 1,
                  height: "44px",
                  background: copied ? "rgba(0,200,120,0.18)" : "rgba(182,160,255,0.12)",
                  border: `1px solid ${copied ? "rgba(0,200,120,0.35)" : "rgba(182,160,255,0.25)"}`,
                  borderRadius: "10px",
                  color: copied ? "#00c878" : "#b6a0ff",
                  fontWeight: 700,
                  fontSize: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  transition: "all 0.2s",
                }}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "15px", fontVariationSettings: copied ? "'FILL' 1" : "'FILL' 0" }}>
                  {copied ? "check" : "content_copy"}
                </span>
                {copied ? "Copiado!" : "Copiar Tudo"}
              </button>

              <button
                onClick={handleBackToHooks}
                style={{
                  flex: 1,
                  height: "44px",
                  background: "rgba(0,227,253,0.10)",
                  border: "1px solid rgba(0,227,253,0.22)",
                  borderRadius: "10px",
                  color: "#00e3fd",
                  fontWeight: 700,
                  fontSize: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  transition: "background 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(0,227,253,0.18)")}
                onMouseLeave={e => (e.currentTarget.style.background = "rgba(0,227,253,0.10)")}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "15px" }}>tune</span>
                Trocar Gancho
              </button>

              <button
                onClick={handleReset}
                style={{
                  width: "44px",
                  height: "44px",
                  background: "rgba(72,72,72,0.15)",
                  border: "1px solid rgba(72,72,72,0.25)",
                  borderRadius: "10px",
                  color: "#ababab",
                  fontWeight: 700,
                  fontSize: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background 0.2s",
                  flexShrink: 0,
                }}
                title="Começar do zero"
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(72,72,72,0.28)")}
                onMouseLeave={e => (e.currentTarget.style.background = "rgba(72,72,72,0.15)")}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "17px" }}>refresh</span>
              </button>
            </div>
          </>
        )}
      </main>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}

function ErrorBox({ message }: { message: string }) {
  return (
    <div
      style={{
        background: "rgba(167,1,56,0.20)",
        border: "1px solid rgba(255,110,132,0.30)",
        borderRadius: "10px",
        padding: "12px 16px",
        color: "#ff6e84",
        fontSize: "13px",
        display: "flex",
        gap: "8px",
        alignItems: "flex-start",
      }}
    >
      <span className="material-symbols-outlined" style={{ fontSize: "16px", flexShrink: 0, marginTop: "1px" }}>error</span>
      {message}
    </div>
  );
}

function VisualRow({ icon, label, value, color }: { icon: string; label: string; value: string; color: string }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
      <span
        className="material-symbols-outlined"
        style={{ fontSize: "14px", color, flexShrink: 0, marginTop: "2px", fontVariationSettings: "'FILL' 1" }}
      >
        {icon}
      </span>
      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "baseline" }}>
        <span style={{ fontSize: "10px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.10em", color, flexShrink: 0 }}>
          {label}
        </span>
        <span style={{ fontSize: "12px", color: "#c8c8c8", lineHeight: 1.5 }}>{value}</span>
      </div>
    </div>
  );
}
