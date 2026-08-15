import React, { useState } from "react";
import { GLOBAL_CSS } from "./theme.js";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import AuthScreen from "./pages/AuthScreen.jsx";
import FinansApp from "./FinansApp.jsx";

function Root({ darkMode, setDarkMode }) {
  const { user, ready } = useAuth();
  if (!ready) return null;
  return user ? <FinansApp darkMode={darkMode} setDarkMode={setDarkMode} /> : <AuthScreen />;
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  return (
    <div className="fin-root" data-theme={darkMode ? "dark" : "light"}>
      <style>{GLOBAL_CSS}</style>
      <AuthProvider>
        <Root darkMode={darkMode} setDarkMode={setDarkMode} />
      </AuthProvider>
    </div>
  );
}
