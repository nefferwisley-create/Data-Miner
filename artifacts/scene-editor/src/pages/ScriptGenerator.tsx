import { useState } from "react";

interface ScriptGeneratorProps {
  onBack: () => void;
}

export default function ScriptGenerator({ onBack }: ScriptGeneratorProps) {
  const [tema, setTema] = useState("");
  const [roteiro, setRoteiro] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    if (!tema.trim()) return;
    setLoading(true);
    setError("");
    setRoteiro("");
    try {
      const res = await fetch("/api/scripts/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tema }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Erro desconhecido");
      setRoteiro(data.roteiro);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Erro ao gerar roteiro.");
    } finally {
      setLoading(false);
    }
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
          background: "rgba(19,19,19,0.60)",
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
          onClick={onBack}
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
        <h1
          style={{
            color: "#b6a0ff",
            fontWeight: 700,
            fontSize: "18px",
            margin: 0,
            letterSpacing: "-0.02em",
          }}
        >
          Gerador de Roteiros
        </h1>
        <div style={{ width: "24px" }} />
      </header>

      {/* Content */}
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
        {/* Hero label */}
        <div style={{ paddingTop: "8px" }}>
          <p
            style={{
              fontSize: "12px",
              color: "#ababab",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              fontWeight: 700,
              margin: 0,
            }}
          >
            IA · Roteiro com Gancho de 2s
          </p>
          <p
            style={{
              fontSize: "14px",
              color: "#ffffff",
              marginTop: "6px",
              lineHeight: 1.5,
            }}
          >
            Digite o tema do seu vídeo e gere um roteiro com gancho para prender a atenção nos primeiros 2 segundos.
          </p>
        </div>

        {/* Input area */}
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
          <label
            style={{
              fontSize: "11px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "#ababab",
            }}
          >
            Tema do vídeo
          </label>
          <textarea
            value={tema}
            onChange={e => setTema(e.target.value)}
            placeholder="Ex: Como ganhar dinheiro na internet, Receita de bolo de chocolate, Dicas de produtividade..."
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
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleGenerate();
            }}
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !tema.trim()}
            style={{
              width: "100%",
              height: "48px",
              background:
                loading || !tema.trim()
                  ? "rgba(182,160,255,0.20)"
                  : "linear-gradient(to right, #b6a0ff, #7e51ff)",
              border: "none",
              borderRadius: "10px",
              color: loading || !tema.trim() ? "#ababab" : "#000",
              fontWeight: 700,
              fontSize: "14px",
              cursor: loading || !tema.trim() ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              transition: "all 0.2s",
              letterSpacing: "-0.01em",
            }}
          >
            {loading ? (
              <>
                <div
                  style={{
                    width: "16px",
                    height: "16px",
                    border: "2px solid rgba(182,160,255,0.30)",
                    borderTop: "2px solid #b6a0ff",
                    borderRadius: "50%",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
                Gerando roteiro...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined" style={{ fontSize: "18px", fontVariationSettings: "'FILL' 1" }}>
                  auto_awesome
                </span>
                Gerar Roteiro com IA
              </>
            )}
          </button>
        </div>

        {/* Error */}
        {error && (
          <div
            style={{
              background: "rgba(167,1,56,0.20)",
              border: "1px solid rgba(255,110,132,0.30)",
              borderRadius: "10px",
              padding: "12px 16px",
              color: "#ff6e84",
              fontSize: "13px",
            }}
          >
            {error}
          </div>
        )}

        {/* Result */}
        {roteiro && (
          <div
            style={{
              background: "#131313",
              border: "1px solid rgba(182,160,255,0.20)",
              borderRadius: "12px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              animation: "fadeIn 0.4s ease",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "4px",
              }}
            >
              <span
                className="material-symbols-outlined"
                style={{ color: "#b6a0ff", fontSize: "18px" }}
              >
                movie_edit
              </span>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#b6a0ff",
                }}
              >
                Roteiro Gerado
              </span>
            </div>
            <div
              style={{
                fontSize: "14px",
                lineHeight: 1.7,
                color: "#e0e0e0",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              {roteiro}
            </div>
            <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
              <button
                onClick={() => navigator.clipboard.writeText(roteiro)}
                style={{
                  flex: 1,
                  height: "40px",
                  background: "rgba(182,160,255,0.12)",
                  border: "1px solid rgba(182,160,255,0.25)",
                  borderRadius: "8px",
                  color: "#b6a0ff",
                  fontWeight: 600,
                  fontSize: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  transition: "background 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(182,160,255,0.22)")}
                onMouseLeave={e => (e.currentTarget.style.background = "rgba(182,160,255,0.12)")}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>content_copy</span>
                Copiar
              </button>
              <button
                onClick={() => { setRoteiro(""); setTema(""); }}
                style={{
                  flex: 1,
                  height: "40px",
                  background: "rgba(0,227,253,0.10)",
                  border: "1px solid rgba(0,227,253,0.25)",
                  borderRadius: "8px",
                  color: "#00e3fd",
                  fontWeight: 600,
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
                <span className="material-symbols-outlined" style={{ fontSize: "16px" }}>refresh</span>
                Novo
              </button>
            </div>
          </div>
        )}
      </main>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
