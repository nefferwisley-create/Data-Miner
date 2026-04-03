import { useEffect, useRef, useState } from "react";
import { ClerkProvider, SignIn, SignUp, useUser, useClerk } from "@clerk/react";
import { Switch, Route, useLocation, Router as WouterRouter, Redirect } from "wouter";
import SceneEditor from "@/pages/SceneEditor";
import ScriptGenerator from "@/pages/ScriptGenerator";
import OnboardingScreen from "@/pages/OnboardingScreen";
import LandingPage from "@/pages/LandingPage";

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string;
const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL as string | undefined;
const basePath = (import.meta.env.BASE_URL as string).replace(/\/$/, "");

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

type Screen = "estudio" | "escrever";

interface UserProfile {
  nicho: string;
  estilo: string;
  formato: string;
}

function AppShell() {
  const { user, isLoaded } = useUser();
  const [screen, setScreen] = useState<Screen>("estudio");
  const [profile, setProfile] = useState<UserProfile | null | "loading">("loading");

  useEffect(() => {
    if (!isLoaded || !user) return;
    fetch("/api/profile")
      .then((r) => r.json())
      .then((d) => setProfile(d.profile ?? null))
      .catch(() => setProfile(null));
  }, [isLoaded, user]);

  if (!isLoaded || profile === "loading") {
    return <FullscreenLoader />;
  }

  if (!user) {
    return <Redirect to="/" />;
  }

  if (profile === null) {
    return <OnboardingScreen onComplete={(p) => setProfile(p)} />;
  }

  if (screen === "escrever") {
    return <ScriptGenerator onBack={() => setScreen("estudio")} />;
  }

  return <SceneEditor onNavigate={setScreen} />;
}

function HomeRoute() {
  const { user, isLoaded } = useUser();
  if (!isLoaded) return <FullscreenLoader />;
  if (user) return <Redirect to="/app" />;
  return <LandingPage />;
}

function SignInPage() {
  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "#0e0e0e",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <SignIn
        routing="path"
        path={`${basePath}/sign-in`}
        signUpUrl={`${basePath}/sign-up`}
        forceRedirectUrl={`${basePath}/app`}
        appearance={{
          variables: {
            colorPrimary: "#b6a0ff",
            colorBackground: "#131313",
            colorText: "#ffffff",
            colorInputBackground: "#0e0e0e",
            colorInputText: "#ffffff",
            borderRadius: "10px",
          },
          elements: {
            card: { boxShadow: "0 0 40px rgba(182,160,255,0.15)", border: "1px solid rgba(182,160,255,0.20)" },
          },
        }}
      />
    </div>
  );
}

function SignUpPage() {
  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "#0e0e0e",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <SignUp
        routing="path"
        path={`${basePath}/sign-up`}
        signInUrl={`${basePath}/sign-in`}
        forceRedirectUrl={`${basePath}/app`}
        appearance={{
          variables: {
            colorPrimary: "#b6a0ff",
            colorBackground: "#131313",
            colorText: "#ffffff",
            colorInputBackground: "#0e0e0e",
            colorInputText: "#ffffff",
            borderRadius: "10px",
          },
          elements: {
            card: { boxShadow: "0 0 40px rgba(182,160,255,0.15)", border: "1px solid rgba(182,160,255,0.20)" },
          },
        }}
      />
    </div>
  );
}

function FullscreenLoader() {
  return (
    <div
      style={{
        minHeight: "100dvh",
        background: "#0e0e0e",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <div
        style={{
          width: "36px",
          height: "36px",
          border: "3px solid rgba(182,160,255,0.20)",
          borderTop: "3px solid #b6a0ff",
          borderRadius: "50%",
          animation: "spin 0.8s linear infinite",
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

function ClerkProviderWithRoutes() {
  const [, setLocation] = useLocation();
  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl || undefined}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <Switch>
        <Route path="/" component={HomeRoute} />
        <Route path="/sign-in/*?" component={SignInPage} />
        <Route path="/sign-up/*?" component={SignUpPage} />
        <Route path="/app" component={AppShell} />
        <Route>
          <Redirect to="/" />
        </Route>
      </Switch>
    </ClerkProvider>
  );
}

export default function App() {
  if (!clerkPubKey) {
    return (
      <div style={{ color: "#ff6e84", padding: "24px", fontFamily: "monospace" }}>
        Configuração incompleta: VITE_CLERK_PUBLISHABLE_KEY não encontrada.
      </div>
    );
  }
  return (
    <WouterRouter base={basePath}>
      <ClerkProviderWithRoutes />
    </WouterRouter>
  );
}
