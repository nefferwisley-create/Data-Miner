import { useState } from "react";

const filmstripFrames = [
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDJx192v3m2hWmIzjya4jnK8LOkOBI8qStPipk4S5P5OtZa7U3MjtluXcLq_e7tVj8gqCjHVNg0jlAOMnCJewwMv7bH6WSVHaMuI6g6gks1iqmR1tC8Qy7TeqyAQrPSK8G71onaIVNCm--BGPho-wW_ai2cb_rwrZf_59gNa7tkLJe-s2ZZW0gfKoXYyWahFykll9WVNM-q8MFwwNZuNn_Jz0VJcLuRliyoTSJm3w9MphqX2TWvGbxdb6FQAhkLmTB5-w9ks0s1k54",
    alt: "close-up of retro tech equipment with neon lighting",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD3GMvu3S86V7ya09w1GI4Mf7FRePMAfKyG_lNOKXrzfJtV5bcLua3nSEK4Vl9TIbkOfLjVOHHpY7lRNjO1OhJsptpQdiYBut2LNuk9aA3g_LwjXxo-_RJYKxHaHs9Tc_U7bam2Dp0waNothIi45VP9C2DmAmsKwjZAYfThPA-GI2SoP7SfmjqA6siz2yCB4N0VTcrds8WSktlhry-wRI0q-6dfn2rfpt1Q3KYESq6rG60fWd9EpFHKfoRP-4J_GcGbyhmID4xgGKk",
    alt: "glowing electronic circuit boards in purple light",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuAs18u_W3GAVpHYpAU13nrVK2e01bwQoy2655WICT1R9SFigIfYItpbg1jS8q-Ti6imakp97kcyYS5ZerfNDekCzDf1vCPWN1L3J_AaUTicW2GMBjbjY6eAIqifiktptJoinZcnagTYt4RB_7lIegATTE3xPXak4jlV1qqnaBsFqQ--z5AUq0y_35JAOUIjsqsd0Ri9769lZh3OAbfGQB5KdTHaQY0KHuYTicNuhoh2FvCCVDMGVsRnA_FaFDKN_woJecb2VWLOywk",
    alt: "digital binary code reflected on dark glass",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuDR00_qdg1ghryrlzgNbWVgA-5JY4fSk5TrYkQPm-hi5AXtx0sMDhC-NoxEhHnYHvU-DK34YdatwkbXKwAHqCkLRVcT9uvyQ-uuN8_bqYLqB1TsaaaG1yZ4yIfBHYBNhZL8rO5-RkvOCI0lJyowLI2oaC3QbBVdoNihf4x2RBw9JT15sWmV_fdvIfHX3jMOH1wbqg5S9hB214G7YR9EqqalSYPJUkoenZ3ZtObVnFHs5g58-UlPgRoikRh7jria9UZ9rIv-E2MnTro",
    alt: "neon cyan grid landscape 80s synthwave style",
  },
  {
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuCRVegZyiEGmGPlsXA2A0QzvUzVEzloDxXqrHjJKIzF82uljgG6YAJXyQ8G5JAhVrCe3kYZiuMeDDjEjY9oo54jDLpOLkCgyZM0-tDXpgleBR5HLH5hxGJGj8ozAZ4OjBh2w6wOE2LjA92fxAZHspp85Yn0HFqG8P1X9rWLTIwi4FAaYu1coly7ZUn5-nk1WVycP_I4qnys-w-BaLXfIotEuiiBmoRLD_TQThFYGL6QmQ2ymfhxj-012qkshnAvKNaXGsPLXlFyegs",
    alt: "abstract motion blur of violet laser beams",
  },
];

const quickActions = [
  { icon: "subtitles", label: "Legendas Automáticas", color: "primary" },
  { icon: "music_note", label: "Música de Fundo", color: "secondary" },
  { icon: "auto_fix_high", label: "Filtros Neon", color: "primary" },
  { icon: "record_voice_over", label: "Voz por IA", color: "secondary" },
];

const navItems = [
  { icon: "movie_edit", label: "Escrever", active: false },
  { icon: "video_library", label: "Estúdio", active: true },
  { icon: "auto_stories", label: "Biblioteca", active: false },
  { icon: "person", label: "Perfil", active: false },
];

export default function SceneEditor() {
  const [veoLoading, setVeoLoading] = useState(false);

  function handleGenerateVeo() {
    setVeoLoading(true);
    setTimeout(() => setVeoLoading(false), 3000);
  }

  return (
    <div
      style={{ background: "#0e0e0e", color: "#fff", fontFamily: "'Inter', sans-serif", minHeight: "100dvh", paddingBottom: "6rem" }}
      lang="pt-BR"
    >
      {/* TopAppBar */}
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
          style={{
            color: "#b6a0ff",
            background: "none",
            border: "none",
            cursor: "pointer",
            transform: "scale(0.95)",
            transition: "color 0.2s, transform 0.2s",
            display: "flex",
            alignItems: "center",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "#00e3fd")}
          onMouseLeave={e => (e.currentTarget.style.color = "#b6a0ff")}
          onMouseDown={e => (e.currentTarget.style.transform = "scale(0.90)")}
          onMouseUp={e => (e.currentTarget.style.transform = "scale(0.95)")}
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1
          style={{
            color: "#b6a0ff",
            fontFamily: "'Inter', sans-serif",
            letterSpacing: "-0.02em",
            fontWeight: 700,
            fontSize: "18px",
            margin: 0,
          }}
        >
          Editar Cena
        </h1>
        <button
          style={{
            color: "#b6a0ff",
            background: "none",
            border: "none",
            cursor: "pointer",
            transform: "scale(0.95)",
            transition: "color 0.2s, transform 0.2s",
            display: "flex",
            alignItems: "center",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "#00e3fd")}
          onMouseLeave={e => (e.currentTarget.style.color = "#b6a0ff")}
          onMouseDown={e => (e.currentTarget.style.transform = "scale(0.90)")}
          onMouseUp={e => (e.currentTarget.style.transform = "scale(0.95)")}
        >
          <span className="material-symbols-outlined">save</span>
        </button>
      </header>

      {/* Main Content */}
      <main
        style={{
          paddingTop: "80px",
          paddingLeft: "16px",
          paddingRight: "16px",
          maxWidth: "896px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
        }}
      >
        {/* Video Preview Section */}
        <section style={{ position: "relative" }} className="group">
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "16/9",
              borderRadius: "12px",
              overflow: "hidden",
              background: "#000",
              border: "1px solid rgba(72,72,72,0.10)",
              boxShadow: "0 25px 50px rgba(0,0,0,0.8)",
            }}
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDiw1UHTefbDgGgLyvIIexQ-eBntZjyUEPfUDy8PT8O0VQJ7mw2PER_jLofTNogmASu35JQqdX2_NgQ3rKa0etoxA8apNWlh6swRXuhM23IRl-D2rJzX4c55K6OB7YDoRBuq3NvEfyiCiRcvZOfJtvzedLM-_27YpeHzqFVujNE2uOHkVi8ccYgPgBTzgRSFcIfC1q_OSXSSwzvBJjv9a_wkt1-KiaKkUgSzDr8neWImXgUdU_n70EkcXmH-HpynomivhyjkFJ_JU"
              alt="futuristic neon interface with glowing data streams and digital glitch effects in deep purple and cyan tones"
              style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.8, display: "block" }}
            />

            {/* Playback Overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(0,0,0,0.20)",
                transition: "background 0.3s",
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLDivElement).style.background = "rgba(0,0,0,0.40)")}
              onMouseLeave={e => ((e.currentTarget as HTMLDivElement).style.background = "rgba(0,0,0,0.20)")}
            >
              <button
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  background: "rgba(182,160,255,0.20)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "1px solid rgba(182,160,255,0.30)",
                  color: "#b6a0ff",
                  cursor: "pointer",
                  transition: "transform 0.15s",
                }}
                onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.1)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
                onMouseDown={e => (e.currentTarget.style.transform = "scale(0.9)")}
                onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
              >
                <span
                  className="material-symbols-outlined fill"
                  style={{ fontSize: "40px", fontVariationSettings: "'FILL' 1" }}
                >
                  play_arrow
                </span>
              </button>
            </div>

            {/* Time Indicator */}
            <div
              style={{
                position: "absolute",
                bottom: "16px",
                left: "16px",
                background: "rgba(38,38,38,0.60)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                padding: "4px 12px",
                borderRadius: "999px",
                fontSize: "11px",
                fontFamily: "monospace",
                letterSpacing: "0.15em",
                color: "#00e3fd",
                border: "1px solid rgba(0,227,253,0.20)",
              }}
            >
              00:12 / 00:45
            </div>

            {/* Veo Loading Overlay */}
            {veoLoading && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 20,
                  background: "rgba(14,14,14,0.80)",
                  backdropFilter: "blur(8px)",
                  WebkitBackdropFilter: "blur(8px)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.5s",
                }}
              >
                <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <div
                    style={{
                      width: "64px",
                      height: "64px",
                      border: "4px solid rgba(182,160,255,0.20)",
                      borderTop: "4px solid #b6a0ff",
                      borderRadius: "50%",
                      animation: "spin 1s linear infinite",
                    }}
                  />
                  <span
                    className="material-symbols-outlined"
                    style={{
                      position: "absolute",
                      color: "#b6a0ff",
                      animation: "pulse 1.5s ease-in-out infinite",
                    }}
                  >
                    auto_awesome
                  </span>
                </div>
                <p
                  style={{
                    marginTop: "16px",
                    color: "#b6a0ff",
                    fontWeight: 700,
                    letterSpacing: "0.15em",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    animation: "pulse 1.5s ease-in-out infinite",
                  }}
                >
                  Processando via Veo 3...
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Timeline Section */}
        <section
          style={{
            background: "#131313",
            padding: "16px",
            borderRadius: "12px",
            border: "1px solid rgba(72,72,72,0.10)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "12px",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "#ababab",
              }}
            >
              Linha do Tempo
            </span>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <button
                onClick={handleGenerateVeo}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "4px 12px",
                  borderRadius: "999px",
                  background: "rgba(182,160,255,0.20)",
                  border: "1px solid rgba(182,160,255,0.40)",
                  color: "#b6a0ff",
                  cursor: "pointer",
                  fontSize: "10px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginRight: "8px",
                  transition: "background 0.2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.background = "rgba(182,160,255,0.30)")}
                onMouseLeave={e => (e.currentTarget.style.background = "rgba(182,160,255,0.20)")}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "14px" }}>auto_awesome</span>
                Gerar Vídeo com Veo 3
              </button>
              <button
                style={{
                  padding: "4px",
                  background: "none",
                  border: "none",
                  color: "#ababab",
                  cursor: "pointer",
                  transition: "color 0.2s",
                  display: "flex",
                  alignItems: "center",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "#b6a0ff")}
                onMouseLeave={e => (e.currentTarget.style.color = "#ababab")}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>zoom_in</span>
              </button>
              <button
                style={{
                  padding: "4px",
                  background: "none",
                  border: "none",
                  color: "#ababab",
                  cursor: "pointer",
                  transition: "color 0.2s",
                  display: "flex",
                  alignItems: "center",
                }}
                onMouseEnter={e => (e.currentTarget.style.color = "#b6a0ff")}
                onMouseLeave={e => (e.currentTarget.style.color = "#ababab")}
              >
                <span className="material-symbols-outlined" style={{ fontSize: "18px" }}>zoom_out</span>
              </button>
            </div>
          </div>

          {/* Timeline track */}
          <div
            style={{
              position: "relative",
              height: "80px",
              background: "#000",
              borderRadius: "8px",
              border: "1px solid rgba(72,72,72,0.05)",
              overflow: "hidden",
              display: "flex",
            }}
          >
            {/* Filmstrip */}
            <div
              style={{
                flex: 1,
                display: "flex",
                overflow: "hidden",
                opacity: 0.5,
                gap: "4px",
                padding: "4px",
              }}
            >
              {filmstripFrames.map((frame, i) => (
                <img
                  key={i}
                  src={frame.src}
                  alt={frame.alt}
                  style={{
                    height: "100%",
                    width: "96px",
                    objectFit: "cover",
                    borderRadius: "2px",
                    flexShrink: 0,
                  }}
                />
              ))}
            </div>

            {/* Playhead */}
            <div
              style={{
                position: "absolute",
                left: "33.333%",
                top: 0,
                bottom: 0,
                width: "2px",
                background: "#00e3fd",
                boxShadow: "0 0 15px rgba(0,227,253,0.3)",
                zIndex: 10,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "12px",
                  height: "12px",
                  background: "#00e3fd",
                  rotate: "45deg",
                }}
              />
            </div>

            {/* Trim handle left */}
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: "16px",
                width: "8px",
                background: "rgba(182,160,255,0.40)",
                borderRadius: "2px 0 0 2px",
                cursor: "ew-resize",
                borderLeft: "2px solid #b6a0ff",
              }}
            />
            {/* Trim handle right */}
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                right: "48px",
                width: "8px",
                background: "rgba(182,160,255,0.40)",
                borderRadius: "0 2px 2px 0",
                cursor: "ew-resize",
                borderRight: "2px solid #b6a0ff",
              }}
            />
          </div>
        </section>

        {/* Quick Actions Bento Grid */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "16px",
          }}
          className="md:grid-cols-4"
        >
          {quickActions.map((action, i) => (
            <button
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "24px",
                borderRadius: "12px",
                background: "#1f1f1f",
                border: "1px solid rgba(72,72,72,0.10)",
                cursor: "pointer",
                transition: "all 0.2s",
                gap: "4px",
              }}
              onMouseEnter={e => {
                const el = e.currentTarget;
                el.style.background = "#262626";
                el.style.border = action.color === "primary"
                  ? "1px solid rgba(182,160,255,0.40)"
                  : "1px solid rgba(0,227,253,0.40)";
              }}
              onMouseLeave={e => {
                const el = e.currentTarget;
                el.style.background = "#1f1f1f";
                el.style.border = "1px solid rgba(72,72,72,0.10)";
              }}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.95)")}
              onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              <span
                className="material-symbols-outlined"
                style={{
                  fontSize: "30px",
                  color: action.color === "primary" ? "#b6a0ff" : "#00e3fd",
                  marginBottom: "12px",
                  transition: "transform 0.2s",
                }}
              >
                {action.icon}
              </span>
              <span
                style={{
                  fontSize: "11px",
                  fontFamily: "'Inter', sans-serif",
                  color: "#ababab",
                  transition: "color 0.2s",
                }}
              >
                {action.label}
              </span>
            </button>
          ))}
        </section>

        {/* Export Action */}
        <div style={{ paddingTop: "16px" }}>
          <button
            style={{
              width: "100%",
              height: "56px",
              background: "linear-gradient(to right, #b6a0ff, #7e51ff)",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              color: "#000",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              fontSize: "16px",
              border: "none",
              cursor: "pointer",
              boxShadow: "0 10px 20px rgba(182,160,255,0.20)",
              transition: "box-shadow 0.2s, transform 0.15s",
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 10px 24px rgba(182,160,255,0.40)")}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 10px 20px rgba(182,160,255,0.20)")}
            onMouseDown={e => (e.currentTarget.style.transform = "scale(0.95)")}
            onMouseUp={e => {
              e.currentTarget.style.transform = "scale(1.01)";
              setTimeout(() => { if (e.currentTarget) e.currentTarget.style.transform = "scale(1)"; }, 150);
            }}
          >
            <span
              className="material-symbols-outlined"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              rocket_launch
            </span>
            Finalizar Vídeo
          </button>
        </div>
      </main>

      {/* Bottom Nav Bar */}
      <nav
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          width: "100%",
          background: "rgba(14,14,14,0.80)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          borderTop: "1px solid rgba(72,72,72,0.15)",
          boxShadow: "0 -8px 48px rgba(0,0,0,0.5)",
          zIndex: 50,
          borderRadius: "16px 16px 0 0",
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          padding: "8px 16px 24px",
        }}
      >
        {navItems.map((item, i) =>
          item.active ? (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                background: "#1f1f1f",
                color: "#00e3fd",
                borderRadius: "12px",
                padding: "6px 16px",
                boxShadow: "0 0 15px rgba(0,227,253,0.20)",
                cursor: "pointer",
                transition: "transform 0.2s",
              }}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.95)")}
              onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                {item.label}
              </span>
            </div>
          ) : (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#ababab",
                padding: "8px",
                cursor: "pointer",
                transition: "color 0.2s, transform 0.2s",
              }}
              onMouseEnter={e => (e.currentTarget.style.color = "#b6a0ff")}
              onMouseLeave={e => (e.currentTarget.style.color = "#ababab")}
              onMouseDown={e => (e.currentTarget.style.transform = "scale(0.95)")}
              onMouseUp={e => (e.currentTarget.style.transform = "scale(1)")}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "10px",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  fontWeight: 700,
                  marginTop: "4px",
                }}
              >
                {item.label}
              </span>
            </div>
          )
        )}
      </nav>

      {/* CSS animations */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @media (min-width: 768px) {
          .md\\:grid-cols-4 {
            grid-template-columns: repeat(4, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
}
