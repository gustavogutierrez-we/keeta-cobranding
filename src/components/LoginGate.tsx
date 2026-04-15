import { useState } from "react";
import { useLanguage } from "@/data/LanguageContext";
import keetaLogo from "@/assets/keeta-login-logo.png";

const CORRECT_PASSWORD = "Keeta&WE_2026";

const LoginGate = ({ onSuccess }: { onSuccess: () => void }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const { t } = useLanguage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === CORRECT_PASSWORD) {
      sessionStorage.setItem("dash_auth", "1");
      onSuccess();
    } else {
      setError(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "linear-gradient(180deg, #FBC02D 55%, #1AE59A 100%)" }}>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-6 bg-card rounded-2xl shadow-lg p-10 w-full max-w-sm"
      >
        <img src={keetaLogo} alt="Keeta" className="w-28 h-28 rounded-2xl" />
        <p className="text-sm font-medium text-foreground">{t("login.prompt")}</p>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full h-10 px-4 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          autoFocus
        />
        {error && <p className="text-destructive text-xs -mt-3">{t("login.error")}</p>}
        <button
          type="submit"
          className="w-full h-10 rounded-lg bg-foreground text-card font-semibold text-sm hover:opacity-90 transition-opacity"
        >
          {t("login.button")}
        </button>
      </form>
    </div>
  );
};

export default LoginGate;
