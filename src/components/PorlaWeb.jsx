import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";

/* ── FONTS ── */
const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
`;

/* ── TOKENS ── */
const T = {
  rose:     "#d64f6e",
  roseMid:  "#e8728a",
  roseLight:"#fde8ec",
  rosePale: "#fff5f7",
  cream:    "#fdf8f5",
  dark:     "#221219",
  ink:      "#4a2535",
  muted:    "#9a7585",
  border:   "rgba(214,79,110,0.12)",
  white:    "#ffffff",
  gold:     "#e9a825",
  green:    "#0ea87a",
  blue:     "#3b7de8",
  purple:   "#8657d6",
};

const serif = "'Playfair Display', Georgia, serif";
const sans  = "'Plus Jakarta Sans', system-ui, sans-serif";

/* ── HELPERS ── */
function useWindowWidth() {
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);
  useEffect(() => {
    const h = () => setW(window.innerWidth);
    window.addEventListener("resize", h);
    return () => window.removeEventListener("resize", h);
  }, []);
  return w;
}

/* ── SHARED COMPONENTS ── */

const Btn = ({ children, variant = "primary", onClick, style = {}, size = "md" }) => {
  const [hov, setHov] = useState(false);
  const base = {
    fontFamily: sans, fontWeight: 700, cursor: "pointer", border: "none",
    borderRadius: size === "sm" ? 10 : 14, transition: "all .22s",
    padding: size === "sm" ? "8px 16px" : size === "lg" ? "16px 36px" : "12px 24px",
    fontSize: size === "sm" ? 13 : size === "lg" ? 16 : 14,
    display: "inline-flex", alignItems: "center", gap: 8,
  };
  const variants = {
    primary: {
      background: hov ? "linear-gradient(135deg,#bf3a5a,#d64f6e)" : "linear-gradient(135deg,#d64f6e,#e8728a)",
      color: T.white,
      boxShadow: hov ? "0 12px 32px rgba(214,79,110,.38)" : "0 4px 16px rgba(214,79,110,.25)",
      transform: hov ? "translateY(-1px)" : "none",
    },
    ghost: {
      background: hov ? T.roseLight : "transparent",
      color: T.rose,
      border: `1.5px solid ${hov ? T.rose : T.border}`,
    },
    gold: {
      background: hov ? "linear-gradient(135deg,#c8881a,#e9a825)" : "linear-gradient(135deg,#e9a825,#f5bc3a)",
      color: T.white,
      boxShadow: hov ? "0 12px 28px rgba(233,168,37,.38)" : "0 4px 14px rgba(233,168,37,.22)",
      transform: hov ? "translateY(-1px)" : "none",
    },
  };
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ ...base, ...variants[variant], ...style }}
    >
      {children}
    </button>
  );
};

const Card = ({ children, style = {}, onClick, hover = true }) => {
  const [hov, setHov] = useState(false);
  return (
    <div
      onClick={onClick}
      onMouseEnter={() => hover && setHov(true)}
      onMouseLeave={() => hover && setHov(false)}
      style={{
        background: T.white,
        borderRadius: 20,
        border: `1px solid ${hov ? "rgba(214,79,110,.2)" : T.border}`,
        boxShadow: hov ? "0 16px 48px rgba(214,79,110,.12)" : "0 2px 12px rgba(34,18,25,.06)",
        transition: "all .25s",
        transform: hov && onClick ? "translateY(-2px)" : "none",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Badge = ({ type }) => {
  const s = type === "pro"
    ? { bg: "linear-gradient(90deg,#e9a825,#f5bc3a)", color: T.white, label: "✦ PRO" }
    : { bg: "rgba(14,168,122,.12)", color: T.green, border: `1px solid rgba(14,168,122,.25)`, label: "✓ Bepul" };
  return (
    <span style={{
      fontFamily: sans, fontSize: 10, fontWeight: 800,
      padding: "3px 9px", borderRadius: 20,
      background: s.bg, color: s.color,
      border: s.border, letterSpacing: "0.05em",
    }}>{s.label}</span>
  );
};

/* ── SIDEBAR / NAV ── */

const NAV_ITEMS = [
  { key: "home",    label: "Bosh sahifa", emoji: "🏠" },
  { key: "modules", label: "Kurslar",     emoji: "📚" },
  { key: "tracker", label: "Sikl",        emoji: "📅" },
  { key: "profile", label: "Profil",      emoji: "👤" },
];

function Sidebar({ tab, setTab }) {
  return (
    <aside style={{
      width: 240, flexShrink: 0,
      background: T.white,
      borderRight: `1px solid ${T.border}`,
      display: "flex", flexDirection: "column",
      position: "sticky", top: 0, height: "100vh",
      boxShadow: "2px 0 20px rgba(34,18,25,.05)",
    }}>
      {/* Logo */}
      <div style={{ padding: "28px 24px 20px", borderBottom: `1px solid ${T.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 40, height: 40, borderRadius: 14,
            background: "linear-gradient(135deg,#d64f6e,#e8728a)",
            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
            boxShadow: "0 6px 18px rgba(214,79,110,.3)",
          }}>🌸</div>
          <span style={{ fontFamily: serif, fontSize: 22, fontWeight: 700, color: T.dark }}>Porla</span>
        </div>
        <p style={{ fontFamily: sans, fontSize: 12, color: T.muted, margin: "8px 0 0", fontWeight: 500 }}>Ayollar salomatligi platformasi</p>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: "16px 12px" }}>
        {NAV_ITEMS.map(n => {
          const active = tab === n.key;
          return (
            <button key={n.key} onClick={() => setTab(n.key)} style={{
              width: "100%", display: "flex", alignItems: "center", gap: 12,
              padding: "12px 14px", borderRadius: 14, border: "none", cursor: "pointer",
              background: active ? "linear-gradient(135deg,rgba(214,79,110,.12),rgba(232,114,138,.08))" : "transparent",
              marginBottom: 4, transition: "all .2s",
              fontFamily: sans, fontSize: 14, fontWeight: active ? 700 : 500,
              color: active ? T.rose : T.ink,
              boxShadow: active ? "inset 0 0 0 1.5px rgba(214,79,110,.2)" : "none",
            }}>
              <span style={{
                width: 34, height: 34, borderRadius: 10, flexShrink: 0,
                background: active ? "linear-gradient(135deg,#d64f6e,#e8728a)" : T.roseLight,
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
                boxShadow: active ? "0 4px 12px rgba(214,79,110,.3)" : "none",
              }}>{n.emoji}</span>
              {n.label}
              {active && <span style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: T.rose }} />}
            </button>
          );
        })}
      </nav>

      {/* Pro banner */}
      <div style={{ padding: "0 12px 24px" }}>
        <div style={{
          background: "linear-gradient(135deg,#2c1a1e,#3d1f2a)",
          borderRadius: 16, padding: "16px",
          boxShadow: "0 8px 24px rgba(34,18,25,.2)",
        }}>
          <p style={{ fontFamily: serif, fontSize: 16, color: T.white, margin: "0 0 6px" }}>✦ Pro rejim</p>
          <p style={{ fontFamily: sans, fontSize: 12, color: "rgba(255,255,255,.6)", margin: "0 0 12px", lineHeight: 1.5 }}>Barcha kurslarga kirish va premium imkoniyatlar</p>
          <Btn variant="gold" size="sm" style={{ width: "100%", justifyContent: "center" }}>Ulash</Btn>
        </div>
      </div>
    </aside>
  );
}

function TopBar({ tab, setTab }) {
  const [open, setOpen] = useState(false);
  const label = NAV_ITEMS.find(n => n.key === tab)?.label;
  return (
    <>
      <header style={{
        background: T.white,
        borderBottom: `1px solid ${T.border}`,
        padding: "0 20px",
        height: 60, display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 100,
        boxShadow: "0 2px 12px rgba(34,18,25,.06)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: "linear-gradient(135deg,#d64f6e,#e8728a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>🌸</div>
          <span style={{ fontFamily: serif, fontSize: 18, fontWeight: 700, color: T.dark }}>Porla</span>
        </div>
        <span style={{ fontFamily: sans, fontSize: 14, fontWeight: 700, color: T.ink }}>{label}</span>
        <button onClick={() => setOpen(o => !o)} style={{
          width: 36, height: 36, background: T.roseLight, border: "none",
          borderRadius: 10, cursor: "pointer", display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 4,
        }}>
          {[0,1,2].map(i => <span key={i} style={{ width: 16, height: 2, background: T.rose, borderRadius: 1, display: "block" }} />)}
        </button>
      </header>
      {open && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 200, background: "rgba(34,18,25,.5)",
          backdropFilter: "blur(4px)",
        }} onClick={() => setOpen(false)}>
          <div onClick={e => e.stopPropagation()} style={{
            position: "absolute", right: 0, top: 0, bottom: 0, width: 260,
            background: T.white, padding: "24px 16px",
            boxShadow: "-8px 0 40px rgba(34,18,25,.15)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 24, paddingBottom: 20, borderBottom: `1px solid ${T.border}` }}>
              <div style={{ width: 36, height: 36, borderRadius: 12, background: "linear-gradient(135deg,#d64f6e,#e8728a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌸</div>
              <span style={{ fontFamily: serif, fontSize: 20, fontWeight: 700, color: T.dark }}>Porla</span>
            </div>
            {NAV_ITEMS.map(n => {
              const active = tab === n.key;
              return (
                <button key={n.key} onClick={() => { setTab(n.key); setOpen(false); }} style={{
                  width: "100%", display: "flex", alignItems: "center", gap: 12,
                  padding: "13px 14px", borderRadius: 14, border: "none", cursor: "pointer",
                  background: active ? T.roseLight : "transparent",
                  marginBottom: 4, fontFamily: sans, fontSize: 14, fontWeight: active ? 700 : 500,
                  color: active ? T.rose : T.ink,
                }}>
                  <span style={{ fontSize: 18 }}>{n.emoji}</span>
                  {n.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}

function BottomNav({ tab, setTab }) {
  return (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
      background: T.white, borderTop: `1px solid ${T.border}`,
      display: "flex", padding: "8px 0 env(safe-area-inset-bottom,8px)",
      boxShadow: "0 -4px 20px rgba(34,18,25,.08)",
    }}>
      {NAV_ITEMS.map(n => {
        const active = tab === n.key;
        return (
          <button key={n.key} onClick={() => setTab(n.key)} style={{
            flex: 1, background: "none", border: "none", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center", gap: 3, padding: "4px 0",
          }}>
            <span style={{
              width: 40, height: 28, borderRadius: 10,
              background: active ? "linear-gradient(135deg,#d64f6e,#e8728a)" : "transparent",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
              boxShadow: active ? "0 4px 10px rgba(214,79,110,.25)" : "none",
              transition: "all .2s",
            }}>{n.emoji}</span>
            <span style={{ fontFamily: sans, fontSize: 10, fontWeight: active ? 700 : 500, color: active ? T.rose : T.muted }}>{n.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

/* ════════════════════════════════════════
   SCREENS (backendlarga bog'langan)
════════════════════════════════════════ */

/* ── HOME ── */
function Home({ w, setTab }) {
  const isLg = w >= 1024;
  const isMd = w >= 640;
  const { user, profile } = useAuth();
  const [modules, setModules] = useState([]);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [cycleData, setCycleData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      if (!user) return;
      
      const { data: modulesData } = await supabase
        .from('modules')
        .select('*, lessons(*)')
        .order('sort_order');

      const { data: completedData } = await supabase
        .from('completed_lessons')
        .select('lesson_id')
        .eq('user_id', user.id);

      const { data: cycleData } = await supabase
        .from('period_tracking')
        .select('*')
        .eq('user_id', user.id)
        .order('start_date', { ascending: false })
        .limit(1)
        .single();

      setModules(modulesData || []);
      setCompletedLessons(completedData?.map(c => c.lesson_id) || []);
      setCycleData(cycleData);
      setLoading(false);
    }

    fetchData();
  }, [user]);

  const totalLessons = modules.reduce((acc, m) => acc + (m.lessons?.length || 0), 0);
  const completedCount = completedLessons.length;
  const progress = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const getCycleDay = () => {
    if (!cycleData?.start_date) return null;
    const start = new Date(cycleData.start_date);
    const today = new Date();
    const diffTime = Math.abs(today - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const cycleDay = getCycleDay();
  const nextPeriod = cycleData?.predicted_next_date
    ? Math.ceil((new Date(cycleData.predicted_next_date) - new Date()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <div style={{ padding: isLg ? "40px 48px" : "24px 20px", paddingBottom: isLg ? 40 : 90 }}>
      {/* Welcome */}
      <div style={{ marginBottom: 32 }}>
        <p style={{ fontFamily: sans, fontSize: 14, color: T.muted, margin: "0 0 4px", fontWeight: 500 }}>Xayrli kun ✨</p>
        <h1 style={{ fontFamily: serif, fontSize: isLg ? 42 : 28, fontWeight: 700, color: T.dark, margin: 0, lineHeight: 1.2 }}>
          {profile?.name || "Porla"}!
        </h1>
      </div>

      {/* Top grid */}
      <div style={{ display: "grid", gridTemplateColumns: isLg ? "1fr 1fr 1fr" : isMd ? "1fr 1fr" : "1fr", gap: 20, marginBottom: 36 }}>
        {/* Cycle card */}
        <div style={{
          gridColumn: isLg ? "span 2" : "span 1",
          background: "linear-gradient(135deg,#d64f6e 0%,#c0415f 40%,#a33358 100%)",
          borderRadius: 24, padding: "28px 28px 24px", position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", width: 220, height: 220, borderRadius: "50%", background: "rgba(255,255,255,.07)", top: -60, right: -40 }} />
          <div style={{ position: "absolute", width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,.05)", bottom: -30, left: 20 }} />
          <div style={{ position: "relative" }}>
            <p style={{ fontFamily: sans, fontSize: 12, color: "rgba(255,255,255,.75)", margin: "0 0 16px", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em" }}>Joriy Tsikl</p>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 40, flexWrap: "wrap" }}>
              <div>
                <p style={{ fontFamily: serif, fontSize: 64, fontWeight: 700, color: T.white, margin: 0, lineHeight: 1 }}>
                  {cycleDay || '—'}
                </p>
                <p style={{ fontFamily: sans, fontSize: 13, color: "rgba(255,255,255,.7)", margin: "4px 0 0" }}>
                  Joriy kun
                </p>
              </div>
              <div>
                <p style={{ fontFamily: serif, fontSize: 40, fontWeight: 700, color: "rgba(255,255,255,.9)", margin: 0, lineHeight: 1 }}>
                  {nextPeriod !== null && nextPeriod > 0 ? nextPeriod : '—'}
                </p>
                <p style={{ fontFamily: sans, fontSize: 13, color: "rgba(255,255,255,.7)", margin: "4px 0 0" }}>
                  Keyingi hayzgacha
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Daily tip */}
        <div style={{ background: "linear-gradient(145deg,#fffbf0,#fef6e4)", borderRadius: 24, padding: "24px", border: "1.5px solid rgba(233,168,37,.2)" }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: "linear-gradient(135deg,#e9a825,#f5bc3a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, marginBottom: 14, boxShadow: "0 6px 16px rgba(233,168,37,.3)" }}>🌙</div>
          <p style={{ fontFamily: sans, fontSize: 11, fontWeight: 700, color: T.gold, textTransform: "uppercase", letterSpacing: "0.07em", margin: "0 0 8px" }}>Kunlik maslahat</p>
          <p style={{ fontFamily: sans, fontSize: 14, color: T.ink, lineHeight: 1.6, margin: "0 0 16px" }}>Sikl ma'lumotlarini kiritish uchun kalendarga o'ting</p>
          <Btn variant="gold" size="sm" onClick={() => setTab('tracker')}>Kalendar →</Btn>
        </div>
      </div>

      {/* Journey */}
      <p style={{ fontFamily: sans, fontSize: 11, fontWeight: 800, color: T.muted, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14 }}>Sizning yo'lingiz</p>
      <Card style={{ padding: "24px 28px", marginBottom: 32 }} hover={false}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: T.roseLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, flexShrink: 0 }}>🌱</div>
          <div style={{ flex: 1, minWidth: 200 }}>
            <p style={{ fontFamily: serif, fontSize: 20, fontWeight: 700, color: T.dark, margin: "0 0 6px" }}>
              {completedCount === 0 ? "Hali hech narsa tugallanmagan" : `${completedCount} ta dars tugallangan`}
            </p>
            <p style={{ fontFamily: sans, fontSize: 14, color: T.muted, margin: "0 0 16px" }}>
              {completedCount === 0 
                ? "Birinchi qadamni qo'ying! Sog'liqqa sarflangan har bir daqiqa foydali." 
                : "Ajoyib! Shunday davom eting."}
            </p>
            <Btn onClick={() => setTab('modules')}>
              🚀 {completedCount === 0 ? "Birinchi darsni boshlash" : "Davom etish"}
            </Btn>
          </div>
          {/* Progress ring */}
          <div style={{ textAlign: "center", flexShrink: 0 }}>
            <svg width="80" height="80" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="32" fill="none" stroke={T.roseLight} strokeWidth="8" />
              <circle 
                cx="40" cy="40" r="32" fill="none" 
                stroke="url(#rg)" strokeWidth="8" 
                strokeDasharray="201" 
                strokeDashoffset={201 - (201 * progress / 100)} 
                strokeLinecap="round" 
                transform="rotate(-90 40 40)" 
              />
              <defs>
                <linearGradient id="rg" x1="0" y1="0" x2="1" y2="0">
                  <stop stopColor="#d64f6e"/>
                  <stop offset="1" stopColor="#e8728a"/>
                </linearGradient>
              </defs>
              <text x="40" y="45" textAnchor="middle" fontFamily={sans} fontSize="14" fontWeight="700" fill={T.rose}>
                {progress}%
              </text>
            </svg>
            <p style={{ fontFamily: sans, fontSize: 11, color: T.muted, margin: "4px 0 0" }}>Bajarildi</p>
          </div>
        </div>
      </Card>

      {/* Courses */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <p style={{ fontFamily: sans, fontSize: 11, fontWeight: 800, color: T.muted, textTransform: "uppercase", letterSpacing: "0.1em", margin: 0 }}>Kurslar</p>
        <button onClick={() => setTab('modules')} style={{ background: "none", border: "none", fontFamily: sans, fontSize: 13, color: T.rose, fontWeight: 700, cursor: "pointer" }}>Barchasi →</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: isLg ? "repeat(3,1fr)" : isMd ? "repeat(2,1fr)" : "1fr", gap: 16 }}>
        {modules.slice(0, 3).map((m, i) => {
          const completedInModule = m.lessons?.filter(l => completedLessons.includes(l.id)).length || 0;
          return (
            <Card key={i} onClick={() => {}} style={{ padding: "20px" }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: T.roseLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, marginBottom: 14 }}>{m.emoji}</div>
              <p style={{ fontFamily: sans, fontSize: 14, fontWeight: 700, color: T.dark, margin: "0 0 6px", lineHeight: 1.4 }}>{m.title}</p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: sans, fontSize: 12, color: T.muted }}>{m.lessons?.length || 0} dars</span>
                <Badge type={m.price > 0 ? "pro" : "free"} />
              </div>
              {completedInModule > 0 && (
                <div style={{ marginTop: 8, height: 4, background: T.roseLight, borderRadius: 2, overflow: "hidden" }}>
                  <div style={{ width: `${(completedInModule / m.lessons?.length) * 100}%`, height: "100%", background: T.rose }} />
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ── MODULES ── */
function Modules({ w }) {
  const isLg = w >= 1024;
  const isMd = w >= 640;
  const { user, isPremium } = useAuth();
  const [modules, setModules] = useState([]);
  const [completedLessons, setCompletedLessons] = useState([]);

  useEffect(() => {
    async function fetchModules() {
      const { data: modulesData } = await supabase
        .from('modules')
        .select('*, lessons(*)')
        .order('sort_order');

      if (user) {
        const { data: completedData } = await supabase
          .from('completed_lessons')
          .select('lesson_id')
          .eq('user_id', user.id);
        
        setCompletedLessons(completedData?.map(c => c.lesson_id) || []);
      }

      setModules(modulesData || []);
    }

    fetchModules();
  }, [user]);

  const totalLessons = modules.reduce((acc, m) => acc + (m.lessons?.length || 0), 0);
  const freeModules = modules.filter(m => m.price === 0);
  const proModules = modules.filter(m => m.price > 0);

  return (
    <div style={{ padding: isLg ? "40px 48px" : "24px 20px", paddingBottom: isLg ? 40 : 90 }}>
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontFamily: serif, fontSize: isLg ? 38 : 26, fontWeight: 700, color: T.dark, margin: "0 0 8px" }}>Kurslar</h2>
        <p style={{ fontFamily: sans, fontSize: 14, color: T.muted, margin: 0 }}>Sog'liq haqida bilimingizni kengaytiring</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: isMd ? "repeat(4,1fr)" : "repeat(2,1fr)", gap: 16, marginBottom: 36 }}>
        {[
          { n: modules.length,   label: "Jami kurslar", bg: "linear-gradient(135deg,#d64f6e,#e8728a)", icon: "📚" },
          { n: freeModules.length, label: "Bepul kurslar", bg: "linear-gradient(135deg,#0ea87a,#34d399)", icon: "✓" },
          { n: proModules.length,  label: "Pro kurslar",  bg: "linear-gradient(135deg,#e9a825,#f5bc3a)", icon: "✦" },
          { n: totalLessons,       label: "Jami darslar", bg: "linear-gradient(135deg,#8657d6,#a78bfa)", icon: "🎓" },
        ].map((s, i) => (
          <div key={i} style={{ background: s.bg, borderRadius: 20, padding: "20px", color: T.white, boxShadow: "0 8px 24px rgba(0,0,0,.1)" }}>
            <p style={{ fontFamily: serif, fontSize: 32, fontWeight: 700, color: T.white, margin: "0 0 4px" }}>{s.n}</p>
            <p style={{ fontFamily: sans, fontSize: 12, color: "rgba(255,255,255,.8)", margin: 0, fontWeight: 600 }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Free modules */}
      <p style={{ fontFamily: sans, fontSize: 11, fontWeight: 800, color: T.green, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14 }}>✓ Bepul kurslar</p>
      <div style={{ display: "grid", gridTemplateColumns: isLg ? "repeat(2,1fr)" : "1fr", gap: 14, marginBottom: 32 }}>
        {freeModules.map((m, i) => {
          const completedCount = m.lessons?.filter(l => completedLessons.includes(l.id)).length || 0;
          return (
            <Card key={i} onClick={() => {}} style={{ padding: "20px 22px" }}>
              <div style={{ display: "flex", gap: 16 }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: T.roseLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, flexShrink: 0 }}>{m.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 6 }}>
                    <p style={{ fontFamily: sans, fontSize: 15, fontWeight: 700, color: T.dark, margin: 0, lineHeight: 1.3 }}>{m.title}</p>
                    <Badge type="free" />
                  </div>
                  <p style={{ fontFamily: sans, fontSize: 13, color: T.muted, margin: "0 0 10px", lineHeight: 1.5 }}>{m.lessons?.length || 0} ta dars</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: sans, fontSize: 12, color: T.muted, fontWeight: 600 }}>📖 {m.lessons?.length} dars</span>
                    <Btn size="sm" onClick={() => {}}>{completedCount > 0 ? "Davom etish →" : "Boshlash →"}</Btn>
                  </div>
                  {completedCount > 0 && (
                    <div style={{ marginTop: 8, height: 4, background: T.roseLight, borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ width: `${(completedCount / m.lessons?.length) * 100}%`, height: "100%", background: T.rose }} />
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Pro modules */}
      {proModules.length > 0 && (
        <div style={{ background: "linear-gradient(145deg,#1e1015,#2d1520)", borderRadius: 24, padding: "24px", marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
            <div>
              <p style={{ fontFamily: serif, fontSize: isLg ? 24 : 20, fontWeight: 700, color: T.white, margin: "0 0 4px" }}>✦ Pro Kurslar</p>
              <p style={{ fontFamily: sans, fontSize: 13, color: "rgba(255,255,255,.55)", margin: 0 }}>
                {isPremium ? "Barcha kurslar siz uchun ochiq" : "Barcha kurslarni ochish uchun Pro rejimga o'ting"}
              </p>
            </div>
            {!isPremium && <Btn variant="gold">Pro ga o'tish ✦</Btn>}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: isLg ? "repeat(3,1fr)" : isMd ? "repeat(2,1fr)" : "1fr", gap: 12 }}>
            {proModules.map((m, i) => {
              const completedCount = isPremium ? (m.lessons?.filter(l => completedLessons.includes(l.id)).length || 0) : 0;
              return (
                <div key={i} style={{
                  background: isPremium ? "rgba(255,255,255,.06)" : "rgba(255,255,255,.06)",
                  borderRadius: 18, padding: "18px",
                  border: "1px solid rgba(255,255,255,.1)",
                  opacity: isPremium ? 1 : 0.85,
                  cursor: isPremium ? "pointer" : "default",
                }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: T.roseLight, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{m.emoji}</div>
                    <span style={{ fontSize: 18 }}>{isPremium ? '🔓' : '🔒'}</span>
                  </div>
                  <p style={{ fontFamily: sans, fontSize: 13, fontWeight: 700, color: T.white, margin: "0 0 4px", lineHeight: 1.3 }}>{m.title}</p>
                  <p style={{ fontFamily: sans, fontSize: 11, color: "rgba(255,255,255,.45)", margin: 0 }}>{m.lessons?.length} dars · Pro</p>
                  {isPremium && completedCount > 0 && (
                    <div style={{ marginTop: 8, height: 4, background: "rgba(255,255,255,.2)", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ width: `${(completedCount / m.lessons?.length) * 100}%`, height: "100%", background: T.gold }} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── TRACKER ── */
function Tracker({ w }) {
  const isLg = w >= 1024;
  const { user } = useAuth();
  const [periods, setPeriods] = useState([]);
  const [selectedDates, setSelectedDates] = useState([]);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  useEffect(() => {
    async function fetchPeriods() {
      if (!user) return;
      const { data } = await supabase
        .from('period_tracking')
        .select('*')
        .eq('user_id', user.id)
        .order('start_date', { ascending: false });
      setPeriods(data || []);
    }
    fetchPeriods();
  }, [user]);

  const handleDateClick = (day) => {
    if (!day) return;
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const dateStr = date.toISOString().split('T')[0];
    setSelectedDates(prev => 
      prev.includes(dateStr) ? prev.filter(d => d !== dateStr) : [...prev, dateStr]
    );
  };

  const savePeriod = async () => {
    if (!user || selectedDates.length === 0) return;
    const firstDate = selectedDates.sort()[0];
    const lastDate = selectedDates.sort().reverse()[0];
    await supabase.from('period_tracking').insert({
      user_id: user.id,
      start_date: firstDate,
      end_date: lastDate,
    });
    alert("Saqlandi!");
    setSelectedDates([]);
    // refresh
    const { data } = await supabase
      .from('period_tracking')
      .select('*')
      .eq('user_id', user.id)
      .order('start_date', { ascending: false });
    setPeriods(data || []);
  };

  const getDaysInMonth = (date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  const getFirstDayOfMonth = (date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth);
  const firstDay = getFirstDayOfMonth(currentMonth);
  const weekDays = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
  
  const cells = [];
  for (let i = 1; i < firstDay; i++) cells.push(null);
  for (let i = 1; i <= daysInMonth; i++) cells.push(i);

  const lastPeriod = periods[0];

  return (
    <div style={{ padding: isLg ? "40px 48px" : "24px 20px", paddingBottom: isLg ? 40 : 90 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 32, flexWrap: "wrap", gap: 12 }}>
        <div>
          <h2 style={{ fontFamily: serif, fontSize: isLg ? 38 : 26, fontWeight: 700, color: T.dark, margin: "0 0 6px" }}>Porla Kalendari</h2>
          <p style={{ fontFamily: sans, fontSize: 14, color: T.muted, margin: 0 }}>Siklni kuzatib boring</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: isLg ? "1fr 340px" : "1fr", gap: 24 }}>
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
            <div style={{ background: "linear-gradient(135deg,#d64f6e,#e8728a)", borderRadius: 20, padding: "22px" }}>
              <p style={{ fontFamily: sans, fontSize: 11, fontWeight: 700, color: "rgba(255,255,255,.75)", textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 8px" }}>Keyingi hayzgacha</p>
              <p style={{ fontFamily: serif, fontSize: 44, fontWeight: 700, color: T.white, margin: 0, lineHeight: 1 }}>
                {lastPeriod?.predicted_next_date 
                  ? Math.ceil((new Date(lastPeriod.predicted_next_date) - new Date()) / (1000*60*60*24))
                  : '—'}
              </p>
              <p style={{ fontFamily: sans, fontSize: 12, color: "rgba(255,255,255,.6)", margin: "6px 0 0" }}>kun</p>
            </div>
            <Card style={{ padding: "22px" }} hover={false}>
              <p style={{ fontFamily: sans, fontSize: 11, fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em", margin: "0 0 8px" }}>Sikl kuni</p>
              <p style={{ fontFamily: serif, fontSize: 44, fontWeight: 700, color: T.rose, margin: 0, lineHeight: 1 }}>
                {lastPeriod?.start_date 
                  ? Math.ceil((new Date() - new Date(lastPeriod.start_date)) / (1000*60*60*24))
                  : '—'}
              </p>
              <p style={{ fontFamily: sans, fontSize: 12, color: T.muted, margin: "6px 0 0" }}>28 kunlik sikldan</p>
            </Card>
          </div>

          <Card style={{ padding: "24px" }} hover={false}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <button onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))} style={{ width: 36, height: 36, borderRadius: 10, background: T.roseLight, border: "none", cursor: "pointer", fontSize: 18, color: T.rose, fontWeight: 700 }}>‹</button>
              <h3 style={{ fontFamily: serif, fontSize: 20, fontWeight: 700, color: T.dark, margin: 0 }}>
                {currentMonth.toLocaleString('uz', { month: 'long', year: 'numeric' })}
              </h3>
              <button onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))} style={{ width: 36, height: 36, borderRadius: 10, background: T.roseLight, border: "none", cursor: "pointer", fontSize: 18, color: T.rose, fontWeight: 700 }}>›</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6, marginBottom: 10 }}>
              {weekDays.map(d => <div key={d} style={{ textAlign: "center", fontFamily: sans, fontSize: 11, fontWeight: 800, color: T.muted, padding: "4px 0" }}>{d}</div>)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 6 }}>
              {cells.map((d, i) => {
                if (!d) return <div key={i} />;
                const dateStr = `${currentMonth.getFullYear()}-${String(currentMonth.getMonth()+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
                const isPeriod = periods.some(p => p.start_date <= dateStr && (!p.end_date || p.end_date >= dateStr));
                const isSelected = selectedDates.includes(dateStr);
                return (
                  <button key={i} onClick={() => handleDateClick(d)} style={{
                    aspectRatio: "1/1", borderRadius: 12,
                    border: isPeriod ? `2px solid ${T.rose}` : "none",
                    background: isSelected ? "linear-gradient(135deg,#d64f6e,#e8728a)" : isPeriod ? T.roseLight : "transparent",
                    color: isSelected ? T.white : isPeriod ? T.rose : T.dark,
                    fontFamily: sans, fontSize: 13, fontWeight: (isSelected||isPeriod) ? 700 : 400,
                    cursor: "pointer", transition: "all .15s",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    minHeight: 36,
                  }}>{d}</button>
                );
              })}
            </div>
          </Card>

          <Btn onClick={savePeriod} style={{ width: "100%", justifyContent: "center", marginTop: 16 }} size="lg">✓ Saqlash</Btn>
        </div>

        {isLg && (
          <div>
            <Card style={{ padding: "22px", marginBottom: 16 }} hover={false}>
              <p style={{ fontFamily: sans, fontSize: 11, fontWeight: 800, color: T.muted, textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 16px" }}>Tsikl fazalari</p>
              {[
                { label:"Menstruatsiya",  days:"1–5",  color:"#ef4444", desc:"Qon ketish davri" },
                { label:"Follikulyar",   days:"6–13", color:"#f97316", desc:"Yetilish davri" },
                { label:"Ovulyatsiya",   days:"14",   color:T.green,   desc:"Eng hosildor kun" },
                { label:"Lyuteal",       days:"15–28",color:T.purple,  desc:"Muvozanat davri" },
              ].map((f, i) => (
                <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: f.color, flexShrink: 0, marginTop: 4 }} />
                  <div>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                      <p style={{ fontFamily: sans, fontSize: 13, fontWeight: 700, color: T.dark, margin: 0 }}>{f.label}</p>
                      <span style={{ fontFamily: sans, fontSize: 11, color: T.muted, background: T.cream, padding: "2px 8px", borderRadius: 20 }}>{f.days}-kun</span>
                    </div>
                    <p style={{ fontFamily: sans, fontSize: 12, color: T.muted, margin: "2px 0 0" }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </Card>
            <div style={{ background: "linear-gradient(135deg,#d64f6e,#c0415f)", borderRadius: 20, padding: "20px" }}>
              <p style={{ fontFamily: serif, fontSize: 18, fontWeight: 700, color: T.white, margin: "0 0 8px" }}>💡 Bilasizmi?</p>
              <p style={{ fontFamily: sans, fontSize: 13, color: "rgba(255,255,255,.8)", lineHeight: 1.6, margin: "0 0 16px" }}>O'rtacha tsikl 28 kun, lekin 21–35 kun ham normal hisoblanadi.</p>
              <Btn variant="ghost" size="sm" style={{ background: "rgba(255,255,255,.15)", color: T.white, border: "1px solid rgba(255,255,255,.3)" }}>Ko'proq o'qish</Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── PROFILE ── */
function Profile({ w }) {
  const isLg = w >= 1024;
  const isMd = w >= 640;
  const { user, profile, signOut } = useAuth();
  const navigate = useNavigate();
  const [completedCount, setCompletedCount] = useState(0);

  useEffect(() => {
    async function fetchCompleted() {
      if (!user) return;
      const { count } = await supabase
        .from('completed_lessons')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id);
      setCompletedCount(count || 0);
    }
    fetchCompleted();
  }, [user]);

  const menuItems = [
    { icon:"📚", label:"Bajarilgan darslar", sub:`${completedCount} ta dars tugallangan`, color:T.blue,   bg:"#eff6ff" },
    { icon:"📧", label:"Email",              sub:user?.email || '—',   color:T.green,  bg:"#f0fdf4" },
    { icon:"🔔", label:"Bildirishnomalar",   sub:"Yoqilgan",             color:T.purple, bg:"#f3f0ff", arrow:true },
    { icon:"🔒", label:"Maxfiylik",          sub:"Ma'lumotlar himoyasi", color:T.gold,   bg:"#fffbeb", arrow:true },
    { icon:"❓", label:"Yordam markazi",     sub:"Savol va javoblar",    color:"#0891b2",bg:"#ecfeff", arrow:true },
  { icon:"🚪", label:"Chiqish",            sub:"Hisobdan chiqish",     color:"#ef4444",bg:"#fef2f2", arrow:true, danger:true, onClick: async () => { await signOut(); navigate('/login?signed_out=1'); } },
  ];

  return (
    <div style={{ padding: isLg ? "40px 48px" : "24px 20px", paddingBottom: isLg ? 40 : 90 }}>
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontFamily: serif, fontSize: isLg ? 38 : 26, fontWeight: 700, color: T.dark, margin: "0 0 6px" }}>Profil</h2>
        <p style={{ fontFamily: sans, fontSize: 14, color: T.muted, margin: 0 }}>Hisob sozlamalari</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: isLg ? "360px 1fr" : "1fr", gap: 24 }}>
        <div>
          <div style={{
            background: "linear-gradient(135deg,#d64f6e 0%,#b83155 50%,#92244a 100%)",
            borderRadius: 24, padding: "32px 24px", textAlign: "center", marginBottom: 20,
            position: "relative", overflow: "hidden",
            boxShadow: "0 16px 48px rgba(214,79,110,.3)",
          }}>
            <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,.06)", top: -50, right: -40 }} />
            <div style={{ position: "relative" }}>
              <div style={{
                width: 88, height: 88, borderRadius: "50%",
                background: "rgba(255,255,255,.2)", border: "3px solid rgba(255,255,255,.5)",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 16px", fontSize: 40,
              }}>👤</div>
              <p style={{ fontFamily: serif, fontSize: 26, fontWeight: 700, color: T.white, margin: "0 0 4px" }}>{profile?.name || 'Foydalanuvchi'}</p>
              <p style={{ fontFamily: sans, fontSize: 13, color: "rgba(255,255,255,.7)", margin: "0 0 20px" }}>{user?.email}</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
                <div style={{ background: "rgba(255,255,255,.15)", borderRadius: 14, padding: "10px 22px", border: "1px solid rgba(255,255,255,.2)" }}>
                  <p style={{ fontFamily: serif, fontSize: 24, fontWeight: 700, color: T.white, margin: "0 0 2px" }}>{completedCount}</p>
                  <p style={{ fontFamily: sans, fontSize: 11, color: "rgba(255,255,255,.7)", margin: 0, fontWeight: 600 }}>Darslar</p>
                </div>
                <div style={{ background: "rgba(255,255,255,.15)", borderRadius: 14, padding: "10px 22px", border: "1px solid rgba(255,255,255,.2)" }}>
                  <p style={{ fontFamily: serif, fontSize: 24, fontWeight: 700, color: T.white, margin: "0 0 2px" }}>{profile?.is_premium ? "Pro" : "Bepul"}</p>
                  <p style={{ fontFamily: sans, fontSize: 11, color: "rgba(255,255,255,.7)", margin: 0, fontWeight: 600 }}>Tarif</p>
                </div>
              </div>
            </div>
          </div>

          {!profile?.is_premium && (
            <div style={{
              background: "linear-gradient(135deg,#fffbeb,#fef9ef)",
              border: "1.5px solid rgba(233,168,37,.3)",
              borderRadius: 20, padding: "18px 20px",
            }}>
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                <div style={{ width: 48, height: 48, borderRadius: 14, background: "linear-gradient(135deg,#e9a825,#f5bc3a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, boxShadow: "0 6px 16px rgba(233,168,37,.3)", flexShrink: 0 }}>✦</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: sans, fontSize: 15, fontWeight: 800, color: "#92400e", margin: "0 0 2px" }}>Pro ga o'ting</p>
                  <p style={{ fontFamily: sans, fontSize: 12, color: "#b45309", margin: 0 }}>Barcha kurslarga cheksiz kirish</p>
                </div>
                <Btn variant="gold" size="sm">Ulash</Btn>
              </div>
            </div>
          )}
        </div>

        <div>
          <p style={{ fontFamily: sans, fontSize: 11, fontWeight: 800, color: T.muted, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 14 }}>Sozlamalar</p>
          <div style={{ display: "grid", gridTemplateColumns: isMd && !isLg ? "1fr 1fr" : "1fr", gap: 10 }}>
            {menuItems.map((m, i) => (
              <Card key={i} onClick={m.onClick} style={{ padding: "16px 18px", cursor: m.onClick ? 'pointer' : 'default' }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 13, background: m.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{m.icon}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontFamily: sans, fontSize: 14, fontWeight: 700, color: m.danger ? "#ef4444" : T.dark, margin: "0 0 2px" }}>{m.label}</p>
                    <p style={{ fontFamily: sans, fontSize: 12, color: T.muted, margin: 0 }}>{m.sub}</p>
                  </div>
                  {m.arrow && <span style={{ color: T.muted, fontSize: 20 }}>›</span>}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── ROOT ── */
export default function PorlaWeb() {
  const [tab, setTab] = useState("home");
  const w = useWindowWidth();
  const isDesktop = w >= 1024;

  const screens = {
    home:    <Home    w={w} setTab={setTab} />,
    modules: <Modules w={w} />,
    tracker: <Tracker w={w} />,
    profile: <Profile w={w} />,
  };

  return (
    <div style={{ fontFamily: sans, background: T.cream, minHeight: "100vh" }}>
      <style>{`
        ${FONTS}
        *, *::before, *::after { box-sizing: border-box; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(214,79,110,.2); border-radius: 3px; }
        button { transition: all .2s; }
        button:active { transform: scale(.97) !important; }
      `}</style>

      {isDesktop ? (
        <div style={{ display: "flex", minHeight: "100vh" }}>
          <Sidebar tab={tab} setTab={setTab} />
          <main style={{ flex: 1, overflowY: "auto", background: T.cream }}>
            {screens[tab]}
          </main>
        </div>
      ) : (
        <>
          <TopBar tab={tab} setTab={setTab} />
          <main style={{ background: T.cream, minHeight: "calc(100vh - 60px)" }}>
            {screens[tab]}
          </main>
          <BottomNav tab={tab} setTab={setTab} />
        </>
      )}
    </div>
  );
}