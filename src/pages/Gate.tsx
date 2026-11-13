import { useState, useRef, lazy, Suspense } from "react";
import { useNavigate } from "react-router-dom";
import NotFound from "./NotFound";

const HASH = "a78143d8b90390ea7f3d49004b1779d227369729cee74e29f137198101d96ee5";

const AdminLogin = lazy(() => import("./AdminLogin"));
const Admin = lazy(() => import("./Admin"));

const LazyProtectedRoute = lazy(() => import("../components/ProtectedRoute"));

async function sha256(message: string): Promise<string> {
  const data = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const Gate = () => {
  const [phase, setPhase] = useState<"gate" | "auth" | "panel">(
    sessionStorage.getItem("_a") === "1" ? "auth" : "gate"
  );
  const [value, setValue] = useState("");
  const attempts = useRef(0);
  const navigate = useNavigate();

  // No knock token → show 404
  if (sessionStorage.getItem("_g") !== "1") {
    return <NotFound />;
  }

  if (phase === "panel") {
    return (
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <LazyProtectedRoute>
          <Admin />
        </LazyProtectedRoute>
      </Suspense>
    );
  }

  if (phase === "auth") {
    return (
      <Suspense fallback={<div className="min-h-screen bg-background" />}>
        <AdminLogin onSuccess={() => setPhase("panel")} />
      </Suspense>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const hash = await sha256(value);
    if (hash === HASH) {
      sessionStorage.setItem("_a", "1");
      setPhase("auth");
    } else {
      attempts.current++;
      setValue("");
      if (attempts.current >= 3) {
        sessionStorage.clear();
        navigate("/");
      }
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="bg-transparent border-none outline-none text-foreground text-sm caret-transparent focus:caret-foreground w-48"
          autoFocus
          autoComplete="off"
          spellCheck={false}
        />
      </form>
    </div>
  );
};

export default Gate;
