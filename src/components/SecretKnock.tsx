import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const SEQUENCE = "amadivine2026";

const SecretKnock = () => {
  const buffer = useRef("");
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      buffer.current += e.key.toLowerCase();
      if (buffer.current.length > SEQUENCE.length) {
        buffer.current = buffer.current.slice(-SEQUENCE.length);
      }
      if (buffer.current === SEQUENCE) {
        buffer.current = "";
        sessionStorage.setItem("_g", "1");
        navigate("/e");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [navigate]);

  return null;
};

export default SecretKnock;
