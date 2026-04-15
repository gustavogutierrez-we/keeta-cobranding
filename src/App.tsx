import { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { LanguageProvider } from "@/data/LanguageContext";
import LoginGate from "@/components/LoginGate";
import CoBranding from "@/pages/CoBranding";

const queryClient = new QueryClient();

const App = () => {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem("dash_auth") === "1");

  if (!authed) return (
    <LanguageProvider>
      <LoginGate onSuccess={() => setAuthed(true)} />
    </LanguageProvider>
  );

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <BrowserRouter>
          <div className="min-h-screen bg-content-bg">
            <Routes>
              <Route path="/" element={<CoBranding />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </QueryClientProvider>
  );
};

export default App;
