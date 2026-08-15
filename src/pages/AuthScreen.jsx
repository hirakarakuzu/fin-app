import React, { useState } from "react";
import { Wallet, Eye, EyeOff } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

function PasswordField({ value, onChange, placeholder }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <input
        className="fin-input" style={{ paddingRight: 38 }}
        type={show ? "text" : "password"} value={value} onChange={onChange} placeholder={placeholder}
      />
      <button type="button" onClick={() => setShow(!show)}
        style={{ position: "absolute", right: 8, top: 7, background: "none", border: "none", cursor: "pointer", color: "var(--ink-soft)", padding: 4 }}>
        {show ? <EyeOff size={16} /> : <Eye size={16} />}
      </button>
    </div>
  );
}

export default function AuthScreen() {
  const { login, register } = useAuth();
  const [mode, setMode] = useState("login"); // "login" | "register"
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const reset = () => { setError(""); setPassword(""); setConfirmPassword(""); };
  const switchMode = (m) => { setMode(m); reset(); };

  const submit = async () => {
    setError("");
    if (mode === "register" && password !== confirmPassword) {
      setError("Şifreler birbiriyle eşleşmiyor.");
      return;
    }
    setLoading(true);
    try {
      if (mode === "login") await login(email, password);
      else await register(name, email, password);
    } catch (e) {
      setError(e.message || "Bir şeyler ters gitti, lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  };

  const onKeyDown = (e) => { if (e.key === "Enter") submit(); };

  return (
    <div className="fin-auth-wrap">
      <div className="fin-auth-card">
        <div className="fin-auth-logo">
          <div className="fin-logo-mark"><Wallet size={17} color="#fff" /></div>
          <div>
            <div className="fin-serif" style={{ fontWeight: 700, fontSize: 17, lineHeight: 1.1 }}>Bütçe Defteri</div>
            <div style={{ fontSize: 11, color: "var(--ink-soft)" }}>Kişisel Finans</div>
          </div>
        </div>

        <div className="fin-pill-toggle" style={{ marginBottom: 20 }}>
          <button className={mode === "login" ? "active" : ""} onClick={() => switchMode("login")}>Giriş Yap</button>
          <button className={mode === "register" ? "active" : ""} onClick={() => switchMode("register")}>Kayıt Ol</button>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 13 }} onKeyDown={onKeyDown}>
          {mode === "register" && (
            <div className="fin-field">
              <label className="fin-label">Ad Soyad</label>
              <input className="fin-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="Adınız Soyadınız" autoFocus />
            </div>
          )}
          <div className="fin-field">
            <label className="fin-label">E-posta</label>
            <input className="fin-input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ornek@eposta.com" autoFocus={mode === "login"} />
          </div>
          <div className="fin-field">
            <label className="fin-label">Şifre</label>
            <PasswordField value={password} onChange={(e) => setPassword(e.target.value)} placeholder="En az 6 karakter" />
          </div>
          {mode === "register" && (
            <div className="fin-field">
              <label className="fin-label">Şifre (Tekrar)</label>
              <PasswordField value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Şifrenizi tekrar girin" />
            </div>
          )}

          {error && <div className="fin-error-box">{error}</div>}

          <button className="fin-btn fin-btn-primary" style={{ justifyContent: "center", marginTop: 4, padding: "11px 15px" }} onClick={submit} disabled={loading}>
            {loading ? "Lütfen bekleyin..." : mode === "login" ? "Giriş Yap" : "Hesap Oluştur"}
          </button>
        </div>

        <p className="fin-sub" style={{ marginTop: 18, textAlign: "center", fontSize: 12 }}>
          Verileriniz yalnızca bu tarayıcıda saklanır; başka kullanıcılar tarafından görülemez.
        </p>
      </div>
    </div>
  );
}