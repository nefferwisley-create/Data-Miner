import { useState } from "react";
import SceneEditor from "@/pages/SceneEditor";
import ScriptGenerator from "@/pages/ScriptGenerator";

type Screen = "estudio" | "escrever";

function App() {
  const [screen, setScreen] = useState<Screen>("estudio");

  if (screen === "escrever") {
    return <ScriptGenerator onBack={() => setScreen("estudio")} />;
  }

  return <SceneEditor onNavigate={setScreen} />;
}

export default App;
