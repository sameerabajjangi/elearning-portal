import { useState } from "react";

// 🎨 NEW COLOR SCHEME - Sunset Orange + Deep Teal + Gold
const C = {
  primary: "#ff6b35",
  primaryDark: "#e85520",
  secondary: "#0d9488",
  secondaryDark: "#0f766e",
  accent: "#f59e0b",
  dark: "#0f172a",
  darker: "#020617",
  gray: "#64748b",
  light: "#fff7f3",
  lightTeal: "#f0fdfa",
  white: "#ffffff",
  success: "#10b981",
  danger: "#ef4444",
  warning: "#f59e0b",
  gradient1: "linear-gradient(135deg, #ff6b35 0%, #f59e0b 50%, #0d9488 100%)",
  gradient2: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 100%)",
  gradient3: "linear-gradient(135deg, #ff6b35, #e85520)",
  gradient4: "linear-gradient(135deg, #0d9488, #0f766e)",
  cardShadow: "0 8px 32px rgba(255,107,53,0.15)",
  tealShadow: "0 8px 32px rgba(13,148,136,0.15)",
};

const courses = [
  { id: 1, title: "Complete JavaScript Bootcamp", instructor: "Ravi Sharma", category: "Web Development", level: "beginner", price: 0, rating: 4.8, students: 1240, thumb: "💻" },
  { id: 2, title: "React & Node Full Stack", instructor: "Priya Nair", category: "Web Development", level: "intermediate", price: 999, rating: 4.9, students: 870, thumb: "⚛️" },
  { id: 3, title: "Python for Data Science", instructor: "Amit Gupta", category: "Data Science", level: "beginner", price: 499, rating: 4.7, students: 2100, thumb: "🐍" },
  { id: 4, title: "UI/UX Design Masterclass", instructor: "Sara Khan", category: "Design", level: "intermediate", price: 799, rating: 4.6, students: 560, thumb: "🎨" },
  { id: 5, title: "React Native Mobile Apps", instructor: "Dev Patel", category: "Mobile", level: "advanced", price: 1299, rating: 4.8, students: 430, thumb: "📱" },
  { id: 6, title: "Machine Learning A-Z", instructor: "Neha Singh", category: "Data Science", level: "advanced", price: 1499, rating: 4.9, students: 980, thumb: "🤖" },
];

const users = [
  { name: "Arjun Mehta", email: "arjun@gmail.com", role: "student", verified: true },
  { name: "Priya Nair", email: "priya@gmail.com", role: "instructor", verified: true },
  { name: "Rohan Das", email: "rohan@gmail.com", role: "student", verified: false },
  { name: "Sara Khan", email: "sara@gmail.com", role: "instructor", verified: true },
  { name: "Admin", email: "admin@elearning.com", role: "admin", verified: true },
];

const monthlyData = [
  { month: "Jan", count: 12 }, { month: "Feb", count: 28 },
  { month: "Mar", count: 45 }, { month: "Apr", count: 38 },
  { month: "May", count: 62 }, { month: "Jun", count: 55 },
];

const levelStyles = {
  beginner: { bg: "#dcfce7", text: "#15803d" },
  intermediate: { bg: "#fff7ed", text: "#c2410c" },
  advanced: { bg: "#fdf2f8", text: "#9d174d" },
};

function Badge({ children, bg = "#fff0eb", text = C.primary }) {
  return <span style={{ background: bg, color: text, padding: "3px 12px", borderRadius: 20, fontSize: 11, fontWeight: 800, letterSpacing: 0.5 }}>{children}</span>;
}

function Btn({ children, onClick, variant = "primary", size = "md", style = {} }) {
  const base = { cursor: "pointer", border: "2px solid transparent", borderRadius: 10, fontWeight: 700, fontFamily: "inherit", transition: "all .2s", letterSpacing: 0.3 };
  const variants = {
    primary: { background: C.gradient3, color: "#fff", boxShadow: "0 4px 15px rgba(255,107,53,0.4)" },
    teal: { background: C.gradient4, color: "#fff", boxShadow: "0 4px 15px rgba(13,148,136,0.4)" },
    outline: { background: "transparent", color: C.primary, border: `2px solid ${C.primary}` },
    outlineTeal: { background: "transparent", color: C.secondary, border: `2px solid ${C.secondary}` },
    dark: { background: C.dark, color: "#fff" },
    danger: { background: C.danger, color: "#fff" },
    warning: { background: C.warning, color: C.dark },
  };
  const sizes = { sm: { padding: "5px 14px", fontSize: 12 }, md: { padding: "10px 22px", fontSize: 14 }, lg: { padding: "14px 34px", fontSize: 16 } };
  return <button onClick={onClick} style={{ ...base, ...variants[variant], ...sizes[size], ...style }}>{children}</button>;
}

function MiniBarChart({ data }) {
  const max = Math.max(...data.map(d => d.count));
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 130, padding: "0 4px" }}>
      {data.map((d, i) => (
        <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 5 }}>
          <span style={{ fontSize: 11, color: C.gray, fontWeight: 700 }}>{d.count}</span>
          <div style={{ width: "100%", height: (d.count / max) * 100, background: i % 2 === 0 ? C.gradient3 : C.gradient4, borderRadius: "6px 6px 0 0", transition: "height .5s" }} />
          <span style={{ fontSize: 10, color: C.gray, fontWeight: 600 }}>{d.month}</span>
        </div>
      ))}
    </div>
  );
}

// ── PAGES ──────────────────────────────────────────────────────────────────

function HomePage({ setPage }) {
  return (
    <div>
      {/* Hero */}
      <div style={{ background: C.gradient2, color: "#fff", padding: "80px 40px 70px", position: "relative", overflow: "hidden" }}>
        {/* Decorative circles */}
        <div style={{ position: "absolute", top: -60, right: -60, width: 300, height: 300, borderRadius: "50%", background: "rgba(255,107,53,0.15)" }} />
        <div style={{ position: "absolute", bottom: -40, right: 200, width: 200, height: 200, borderRadius: "50%", background: "rgba(13,148,136,0.15)" }} />
        <div style={{ position: "absolute", top: 40, right: 100, width: 100, height: 100, borderRadius: "50%", background: "rgba(245,158,11,0.2)" }} />
        <div style={{ maxWidth: 720, position: "relative" }}>
          <div style={{ display: "inline-block", background: "rgba(255,107,53,0.2)", border: "1px solid rgba(255,107,53,0.4)", borderRadius: 20, padding: "5px 16px", fontSize: 12, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 20, color: "#ffb399" }}>
            🎓 ApexPlanet Capstone Project
          </div>
          <h1 style={{ fontSize: 52, fontWeight: 900, lineHeight: 1.1, marginBottom: 20 }}>
            Learn. Grow.<br />
            <span style={{ background: C.gradient1, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Succeed.</span>
          </h1>
          <p style={{ fontSize: 18, opacity: .8, marginBottom: 36, lineHeight: 1.7 }}>Expert-led courses to build real-world skills. Learn at your own pace, from anywhere.</p>
          <div style={{ display: "flex", gap: 14, marginBottom: 52, flexWrap: "wrap" }}>
            <Btn size="lg" onClick={() => setPage("courses")}>Browse Courses →</Btn>
            <Btn size="lg" variant="outlineTeal" style={{ borderColor: C.secondary, color: "#5eead4" }} onClick={() => setPage("register")}>Join Free</Btn>
          </div>
          <div style={{ display: "flex", gap: 48 }}>
            {[["6+", "Courses", C.primary], ["5K+", "Students", C.accent], ["4", "Instructors", C.secondary]].map(([n, l, color]) => (
              <div key={l}>
                <div style={{ fontSize: 32, fontWeight: 900, color }}>{n}</div>
                <div style={{ opacity: .6, fontSize: 13, marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Categories */}
      <div style={{ padding: "56px 40px", background: C.light }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <h2 style={{ fontSize: 30, fontWeight: 900, color: C.dark }}>Browse <span style={{ color: C.primary }}>Categories</span></h2>
          <p style={{ color: C.gray, marginTop: 8 }}>Find the perfect course for your goals</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, maxWidth: 900, margin: "0 auto" }}>
          {[["💻", "Web Dev", C.primary], ["🐍", "Data Science", C.secondary], ["📱", "Mobile", "#8b5cf6"], ["🎨", "Design", "#ec4899"], ["📊", "Business", C.accent]].map(([icon, name, color]) => (
            <div key={name} onClick={() => setPage("courses")} style={{ background: C.white, borderRadius: 16, padding: "22px 12px", textAlign: "center", cursor: "pointer", border: `2px solid transparent`, transition: "all .2s", fontWeight: 700, fontSize: 13, boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = color; e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 8px 24px ${color}33`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "transparent"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)"; }}>
              <div style={{ fontSize: 30, marginBottom: 10 }}>{icon}</div>
              <div style={{ color: C.dark }}>{name}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Courses */}
      <div style={{ padding: "56px 40px", background: C.white }}>
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <h2 style={{ fontSize: 30, fontWeight: 900, color: C.dark }}>Featured <span style={{ color: C.secondary }}>Courses</span></h2>
          <p style={{ color: C.gray, marginTop: 8 }}>Start learning from our most popular courses</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24, maxWidth: 1050, margin: "0 auto" }}>
          {courses.slice(0, 3).map(c => <CourseCard key={c.id} course={c} setPage={setPage} />)}
        </div>
        <div style={{ textAlign: "center", marginTop: 36 }}>
          <Btn variant="outlineTeal" onClick={() => setPage("courses")}>See All Courses →</Btn>
        </div>
      </div>

      {/* Stats Banner */}
      <div style={{ background: C.gradient1, padding: "48px 40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24, maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          {[["🏆", "Top Rated", "Platform"], ["📚", "6+", "Courses"], ["👥", "5000+", "Students"], ["⭐", "4.8", "Avg Rating"]].map(([icon, val, label]) => (
            <div key={label} style={{ color: "#fff" }}>
              <div style={{ fontSize: 28, marginBottom: 4 }}>{icon}</div>
              <div style={{ fontSize: 28, fontWeight: 900 }}>{val}</div>
              <div style={{ opacity: .8, fontSize: 13 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: C.dark, color: "#fff", padding: "80px 40px", textAlign: "center" }}>
        <h2 style={{ fontSize: 36, fontWeight: 900, marginBottom: 14 }}>Ready to Start <span style={{ color: C.primary }}>Learning?</span></h2>
        <p style={{ opacity: .7, marginBottom: 32, fontSize: 16 }}>Join thousands of students already growing on E-Learn Portal.</p>
        <Btn size="lg" onClick={() => setPage("register")}>Get Started Free 🚀</Btn>
      </div>
    </div>
  );
}

function CourseCard({ course, setPage }) {
  const lvl = levelStyles[course.level] || { bg: "#fff0eb", text: C.primary };
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ background: C.white, borderRadius: 18, overflow: "hidden", boxShadow: hovered ? C.cardShadow : "0 2px 12px rgba(0,0,0,0.07)", border: `1px solid ${hovered ? C.primary + "44" : "#f1f5f9"}`, transition: "all .25s", transform: hovered ? "translateY(-5px)" : "none" }}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div style={{ background: `linear-gradient(135deg, ${C.primary}22, ${C.secondary}22)`, height: 150, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54, position: "relative" }}>
        {course.thumb}
        <div style={{ position: "absolute", top: 12, right: 12 }}>
          <Badge bg={lvl.bg} text={lvl.text}>{course.level}</Badge>
        </div>
      </div>
      <div style={{ padding: "18px 18px 20px" }}>
        <h3 style={{ fontSize: 15, fontWeight: 800, color: C.dark, marginBottom: 6, lineHeight: 1.3 }}>{course.title}</h3>
        <p style={{ color: C.gray, fontSize: 12, marginBottom: 12 }}>by {course.instructor}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: C.gray, marginBottom: 14 }}>
          <span>⭐ <strong style={{ color: C.accent }}>{course.rating}</strong></span>
          <span>👥 {course.students.toLocaleString()}</span>
          <span style={{ marginLeft: "auto", fontWeight: 900, color: C.primary, fontSize: 15 }}>{course.price === 0 ? "🆓 Free" : `₹${course.price}`}</span>
        </div>
        <Btn size="sm" style={{ width: "100%", textAlign: "center" }} onClick={() => setPage("courseDetail")}>View Course →</Btn>
      </div>
    </div>
  );
}

function CoursesPage({ setPage }) {
  const [search, setSearch] = useState("");
  const [level, setLevel] = useState("");
  const filtered = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) && (level === "" || c.level === level));
  const inputStyle = { padding: "11px 16px", borderRadius: 10, border: `2px solid #e2e8f0`, fontSize: 14, fontFamily: "inherit", outline: "none", transition: "border .2s" };
  return (
    <div style={{ paddingBottom: 60 }}>
      <div style={{ background: C.gradient2, color: "#fff", padding: "52px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,107,53,0.1)" }} />
        <h1 style={{ fontSize: 36, fontWeight: 900 }}>All <span style={{ color: C.primary }}>Courses</span></h1>
        <p style={{ opacity: .75, marginTop: 8, fontSize: 15 }}>Expand your skills with expert-led learning</p>
      </div>
      <div style={{ padding: "28px 40px 0" }}>
        <div style={{ display: "flex", gap: 12, marginBottom: 32, flexWrap: "wrap" }}>
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="🔍 Search courses..." style={{ ...inputStyle, flex: 1, minWidth: 200 }}
            onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
          <select value={level} onChange={e => setLevel(e.target.value)} style={{ ...inputStyle, minWidth: 150 }}>
            <option value="">All Levels</option>
            <option value="beginner">🌱 Beginner</option>
            <option value="intermediate">🚀 Intermediate</option>
            <option value="advanced">⚡ Advanced</option>
          </select>
        </div>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 0", color: C.gray }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p>No courses found. Try a different search.</p>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {filtered.map(c => <CourseCard key={c.id} course={c} setPage={setPage} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function CourseDetailPage({ setPage }) {
  const c = courses[1];
  const [enrolled, setEnrolled] = useState(false);
  const lvl = levelStyles[c.level] || {};
  const lessons = ["Introduction & Setup", "JavaScript Fundamentals", "React Basics", "Hooks Deep Dive", "Node.js & Express", "REST API Building", "MySQL Integration", "Deployment"];
  return (
    <div style={{ paddingBottom: 60 }}>
      <div style={{ background: C.gradient2, color: "#fff", padding: "56px 40px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, borderRadius: "50%", background: "rgba(255,107,53,0.1)" }} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 40, maxWidth: 1100, margin: "0 auto" }}>
          <div>
            <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
              <Badge bg={lvl.bg} text={lvl.text}>{c.level}</Badge>
              <Badge bg="rgba(13,148,136,0.2)" text="#5eead4">{c.category}</Badge>
            </div>
            <h1 style={{ fontSize: 30, fontWeight: 900, marginBottom: 14, lineHeight: 1.2 }}>{c.title}</h1>
            <p style={{ opacity: .75, marginBottom: 18, lineHeight: 1.7 }}>Master React, Node.js, Express & MySQL to build full-stack web applications from scratch to deployment.</p>
            <p style={{ opacity: .65, fontSize: 14 }}>👨‍🏫 Instructor: <strong style={{ color: "#fb923c" }}>{c.instructor}</strong></p>
            <div style={{ display: "flex", gap: 24, marginTop: 16, fontSize: 13 }}>
              <span>⭐ <strong style={{ color: C.accent }}>{c.rating}</strong></span>
              <span>👥 {c.students} students</span>
              <span>📖 {lessons.length} lessons</span>
            </div>
          </div>
          <div style={{ background: "#fff", color: C.dark, borderRadius: 20, overflow: "hidden", boxShadow: "0 12px 40px rgba(0,0,0,0.3)" }}>
            <div style={{ background: `linear-gradient(135deg, ${C.primary}33, ${C.secondary}33)`, height: 160, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 64 }}>{c.thumb}</div>
            <div style={{ padding: 22 }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: C.primary, marginBottom: 4 }}>₹{c.price}</div>
              <div style={{ fontSize: 12, color: C.gray, marginBottom: 16 }}>One-time payment · Lifetime access</div>
              {enrolled ? (
                <div style={{ background: "#dcfce7", color: "#15803d", padding: "12px", borderRadius: 10, fontWeight: 700, textAlign: "center" }}>✅ You're Enrolled!</div>
              ) : (
                <Btn style={{ width: "100%", textAlign: "center" }} onClick={() => setEnrolled(true)}>Enroll Now 🚀</Btn>
              )}
              <div style={{ marginTop: 12, fontSize: 12, color: C.gray, textAlign: "center" }}>🔒 Secure payment · 30-day refund</div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: "40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, maxWidth: 1100, margin: "0 auto" }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 900, color: C.dark, marginBottom: 18 }}>📖 Curriculum</h2>
          <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid #f1f5f9", boxShadow: "0 2px 12px rgba(0,0,0,0.05)" }}>
            {lessons.map((l, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", borderBottom: i < lessons.length - 1 ? "1px solid #f8fafc" : "none", background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                <div style={{ width: 28, height: 28, borderRadius: "50%", background: i % 2 === 0 ? C.gradient3 : C.gradient4, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 800, flexShrink: 0 }}>{i + 1}</div>
                <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{l}</span>
                {i < 2 ? <Badge bg="#dcfce7" text="#15803d">Free</Badge> : <span style={{ color: C.gray, fontSize: 12 }}>🔒</span>}
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 900, color: C.dark, marginBottom: 18 }}>⭐ Reviews</h2>
          {[{ name: "Aisha R.", rating: 5, comment: "Best full-stack course! Real-world projects are amazing." }, { name: "Karan M.", rating: 5, comment: "Priya explains everything so clearly. Deployed my first app!" }, { name: "Sneha T.", rating: 4, comment: "Very detailed. Loved the Node.js section especially." }].map((r, i) => (
            <div key={i} style={{ background: i % 2 === 0 ? C.light : C.lightTeal, borderRadius: 14, padding: "16px 20px", marginBottom: 14, border: `1px solid ${i % 2 === 0 ? "#ffe4d6" : "#ccfbf1"}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <strong style={{ fontSize: 14, color: C.dark }}>{r.name}</strong>
                <span style={{ color: C.accent }}>{"⭐".repeat(r.rating)}</span>
              </div>
              <p style={{ fontSize: 13, color: C.gray, lineHeight: 1.5 }}>{r.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LoginPage({ setPage, setLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const handle = () => {
    if (email === "admin@elearning.com" && password === "Admin@123") { setLoggedIn("admin"); setPage("adminDash"); }
    else if (email && password) { setLoggedIn("student"); setPage("dashboard"); }
    else setErr("Please fill all fields.");
  };
  const inputStyle = { width: "100%", padding: "12px 16px", borderRadius: 10, border: "2px solid #e2e8f0", fontSize: 14, fontFamily: "inherit", boxSizing: "border-box", outline: "none", transition: "border .2s" };
  return (
    <div style={{ minHeight: "85vh", display: "flex", alignItems: "center", justifyContent: "center", background: `linear-gradient(135deg, ${C.light} 0%, #f0fdfa 100%)` }}>
      <div style={{ background: "#fff", borderRadius: 24, padding: "48px 44px", width: 420, boxShadow: "0 20px 60px rgba(255,107,53,0.12)" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: C.gradient3, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 14px" }}>📚</div>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: C.dark, marginBottom: 4 }}>Welcome Back!</h2>
          <p style={{ color: C.gray, fontSize: 14 }}>Login to continue learning</p>
        </div>
        {err && <div style={{ background: "#fef2f2", color: C.danger, padding: "10px 14px", borderRadius: 10, marginBottom: 16, fontSize: 13, border: "1px solid #fecaca" }}>{err}</div>}
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: "block", fontWeight: 700, marginBottom: 7, fontSize: 13, color: C.dark }}>Email Address</label>
          <input value={email} onChange={e => setEmail(e.target.value)} placeholder="admin@elearning.com" style={inputStyle}
            onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label style={{ display: "block", fontWeight: 700, marginBottom: 7, fontSize: 13, color: C.dark }}>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Admin@123" style={inputStyle}
            onFocus={e => e.target.style.borderColor = C.primary} onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
        </div>
        <Btn onClick={handle} style={{ width: "100%", textAlign: "center", padding: "13px" }}>Login to E-Learn →</Btn>
        <p style={{ textAlign: "center", marginTop: 20, fontSize: 13, color: C.gray }}>No account? <span style={{ color: C.primary, fontWeight: 700, cursor: "pointer" }} onClick={() => setPage("register")}>Register Free</span></p>
        <div style={{ background: C.light, borderRadius: 10, padding: "10px 14px", marginTop: 16, fontSize: 12, color: C.gray, textAlign: "center" }}>
          Admin: admin@elearning.com / Admin@123
        </div>
      </div>
    </div>
  );
}

function RegisterPage({ setPage }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));
  const inputStyle = { width: "100%", padding: "12px 16px", borderRadius: 10, border: "2px solid #e2e8f0", fontSize: 14, fontFamily: "inherit", boxSizing: "border-box", outline: "none" };
  return (
    <div style={{ minHeight: "85vh", display: "flex", alignItems: "center", justifyContent: "center", background: `linear-gradient(135deg, #f0fdfa 0%, ${C.light} 100%)` }}>
      <div style={{ background: "#fff", borderRadius: 24, padding: "48px 44px", width: 440, boxShadow: "0 20px 60px rgba(13,148,136,0.12)" }}>
        {step === 1 ? (
          <>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, background: C.gradient4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, margin: "0 auto 14px" }}>🎓</div>
              <h2 style={{ fontSize: 26, fontWeight: 900, color: C.dark, marginBottom: 4 }}>Create Account</h2>
              <p style={{ color: C.gray, fontSize: 14 }}>Start learning today for free</p>
            </div>
            {["name", "email", "password"].map(f => (
              <div key={f} style={{ marginBottom: 16 }}>
                <label style={{ display: "block", fontWeight: 700, marginBottom: 7, fontSize: 13, color: C.dark, textTransform: "capitalize" }}>
                  {f === "name" ? "Full Name" : f === "email" ? "Email Address" : "Password"}
                </label>
                <input type={f === "password" ? "password" : "text"} value={form[f]} onChange={set(f)} placeholder={f === "name" ? "John Doe" : f === "email" ? "you@example.com" : "Min 6 characters"} style={inputStyle} />
              </div>
            ))}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: "block", fontWeight: 700, marginBottom: 7, fontSize: 13, color: C.dark }}>Register as</label>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[["student", "🎓 Student"], ["instructor", "👨‍🏫 Instructor"]].map(([val, label]) => (
                  <label key={val} style={{ display: "flex", alignItems: "center", gap: 8, padding: "11px 14px", borderRadius: 10, border: `2px solid ${form.role === val ? C.secondary : "#e2e8f0"}`, background: form.role === val ? C.lightTeal : "#fff", cursor: "pointer", fontWeight: 600, fontSize: 13 }}>
                    <input type="radio" name="role" value={val} checked={form.role === val} onChange={set("role")} style={{ accentColor: C.secondary }} />
                    {label}
                  </label>
                ))}
              </div>
            </div>
            <Btn variant="teal" onClick={() => setStep(2)} style={{ width: "100%", textAlign: "center", padding: "13px" }}>Register & Verify Email →</Btn>
            <p style={{ textAlign: "center", marginTop: 18, fontSize: 13, color: C.gray }}>Already have an account? <span style={{ color: C.primary, fontWeight: 700, cursor: "pointer" }} onClick={() => setPage("login")}>Login</span></p>
          </>
        ) : (
          <>
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 52, marginBottom: 12 }}>📧</div>
              <h2 style={{ fontSize: 24, fontWeight: 900, color: C.dark, marginBottom: 6 }}>Check Your Email</h2>
              <p style={{ color: C.gray, fontSize: 14 }}>OTP sent to <strong style={{ color: C.primary }}>{form.email || "your email"}</strong></p>
            </div>
            <div style={{ background: C.light, borderRadius: 12, padding: "14px 18px", marginBottom: 20, fontSize: 13, color: C.gray, textAlign: "center", border: `1px solid #ffe4d6` }}>
              💡 Demo: any 6 digits work here
            </div>
            <div style={{ marginBottom: 22 }}>
              <input maxLength={6} placeholder="_ _ _ _ _ _" style={{ ...inputStyle, fontSize: 28, textAlign: "center", letterSpacing: 12, fontWeight: 900, color: C.primary }} />
            </div>
            <Btn style={{ width: "100%", textAlign: "center", padding: "13px" }} onClick={() => setPage("login")}>Verify & Continue ✓</Btn>
          </>
        )}
      </div>
    </div>
  );
}

function DashboardPage({ setPage }) {
  return (
    <div style={{ padding: "40px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <div style={{ width: 52, height: 52, borderRadius: 14, background: C.gradient3, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>👋</div>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: C.dark }}>Welcome back, Arjun!</h1>
          <p style={{ color: C.gray, fontSize: 14 }}>Continue your learning journey</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 36 }}>
        {[["📚", "3", "Enrolled", C.primary, C.light], ["✅", "1", "Completed", C.secondary, C.lightTeal], ["⭐", "4.8", "Avg Rating", C.accent, "#fffbeb"]].map(([icon, val, label, color, bg]) => (
          <div key={label} style={{ background: bg, borderRadius: 16, padding: "24px 22px", border: `2px solid ${color}22`, boxShadow: `0 4px 16px ${color}18` }}>
            <div style={{ fontSize: 24, marginBottom: 8 }}>{icon}</div>
            <div style={{ fontSize: 30, fontWeight: 900, color }}>{val}</div>
            <div style={{ fontSize: 13, color: C.gray, marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>

      <h2 style={{ fontSize: 20, fontWeight: 900, color: C.dark, marginBottom: 18 }}>My Courses</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, marginBottom: 36 }}>
        {courses.slice(0, 3).map((c, i) => (
          <div key={c.id} style={{ background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.07)", border: "1px solid #f1f5f9" }}>
            <div style={{ background: `linear-gradient(135deg, ${C.primary}22, ${C.secondary}22)`, height: 90, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>{c.thumb}</div>
            <div style={{ padding: 14 }}>
              <h4 style={{ fontSize: 13, fontWeight: 800, color: C.dark, marginBottom: 10 }}>{c.title}</h4>
              <div style={{ background: "#f1f5f9", borderRadius: 6, height: 7, marginBottom: 6 }}>
                <div style={{ background: i === 2 ? C.gradient4 : C.gradient3, height: 7, borderRadius: 6, width: `${[72, 35, 100][i]}%`, transition: "width .5s" }} />
              </div>
              <small style={{ color: C.gray, fontSize: 11 }}>{[72, 35, 100][i]}% complete</small>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: "#fff", borderRadius: 20, padding: "28px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)", border: "1px solid #f1f5f9" }}>
        <h2 style={{ fontSize: 18, fontWeight: 900, color: C.dark, marginBottom: 22 }}>📊 Enrollment Analytics</h2>
        <MiniBarChart data={monthlyData} />
      </div>
    </div>
  );
}

function AdminDashPage({ setPage }) {
  const [tab, setTab] = useState("overview");
  return (
    <div style={{ padding: "40px", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <div style={{ width: 52, height: 52, borderRadius: 14, background: C.gradient2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, border: `2px solid ${C.primary}` }}>🛡️</div>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: C.dark }}>Admin Dashboard</h1>
          <p style={{ color: C.gray, fontSize: 14 }}>Manage your entire platform</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 28 }}>
        {[["👥", "5", "Total Users", C.primary, C.light], ["📚", "6", "Courses", C.secondary, C.lightTeal], ["🎓", "38", "Enrollments", C.accent, "#fffbeb"]].map(([icon, val, label, color, bg]) => (
          <div key={label} style={{ background: bg, borderRadius: 16, padding: "24px 22px", border: `2px solid ${color}22`, boxShadow: `0 4px 16px ${color}18` }}>
            <div style={{ fontSize: 24 }}>{icon}</div>
            <div style={{ fontSize: 32, fontWeight: 900, color, marginTop: 6 }}>{val}</div>
            <div style={{ fontSize: 13, color: C.gray }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
        {["overview", "users", "courses"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ padding: "9px 20px", borderRadius: 10, border: "none", background: tab === t ? C.gradient3 : "#f1f5f9", color: tab === t ? "#fff" : C.gray, fontWeight: 700, fontSize: 13, cursor: "pointer", textTransform: "capitalize", transition: "all .2s", boxShadow: tab === t ? "0 4px 12px rgba(255,107,53,0.3)" : "none" }}>{t}</button>
        ))}
      </div>

      {tab === "overview" && (
        <div style={{ background: "#fff", borderRadius: 20, padding: "28px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
          <h2 style={{ fontSize: 18, fontWeight: 900, color: C.dark, marginBottom: 22 }}>📊 Monthly Enrollments</h2>
          <MiniBarChart data={monthlyData} />
        </div>
      )}

      {tab === "users" && (
        <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr style={{ background: `linear-gradient(135deg, ${C.light}, #f0fdfa)` }}>{["#", "Name", "Email", "Role", "Verified", "Action"].map(h => <th key={h} style={{ padding: "14px 18px", textAlign: "left", fontWeight: 800, color: C.dark, borderBottom: `2px solid #f1f5f9` }}>{h}</th>)}</tr></thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #f8fafc" }}
                  onMouseEnter={e => e.currentTarget.style.background = C.light}
                  onMouseLeave={e => e.currentTarget.style.background = "#fff"}>
                  <td style={{ padding: "12px 18px", color: C.gray }}>{i + 1}</td>
                  <td style={{ padding: "12px 18px", fontWeight: 700, color: C.dark }}>{u.name}</td>
                  <td style={{ padding: "12px 18px", color: C.gray }}>{u.email}</td>
                  <td style={{ padding: "12px 18px" }}><Badge bg={u.role === "admin" ? "#fff0eb" : u.role === "instructor" ? "#f0fdfa" : "#f8fafc"} text={u.role === "admin" ? C.primary : u.role === "instructor" ? C.secondary : C.gray}>{u.role}</Badge></td>
                  <td style={{ padding: "12px 18px" }}>{u.verified ? "✅" : "❌"}</td>
                  <td style={{ padding: "12px 18px" }}>{u.role !== "admin" && <Btn size="sm" variant="danger">Delete</Btn>}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "courses" && (
        <div style={{ background: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            <thead><tr style={{ background: `linear-gradient(135deg, ${C.light}, #f0fdfa)` }}>{["#", "Course", "Level", "Price", "Students", "Status", "Actions"].map(h => <th key={h} style={{ padding: "14px 18px", textAlign: "left", fontWeight: 800, color: C.dark, borderBottom: "2px solid #f1f5f9" }}>{h}</th>)}</tr></thead>
            <tbody>
              {courses.map((c, i) => (
                <tr key={i} style={{ borderBottom: "1px solid #f8fafc" }}
                  onMouseEnter={e => e.currentTarget.style.background = C.light}
                  onMouseLeave={e => e.currentTarget.style.background = "#fff"}>
                  <td style={{ padding: "12px 18px", color: C.gray }}>{i + 1}</td>
                  <td style={{ padding: "12px 18px", fontWeight: 700 }}>{c.thumb} {c.title.substring(0, 22)}…</td>
                  <td style={{ padding: "12px 18px" }}><Badge bg={levelStyles[c.level]?.bg} text={levelStyles[c.level]?.text}>{c.level}</Badge></td>
                  <td style={{ padding: "12px 18px", color: C.primary, fontWeight: 700 }}>{c.price === 0 ? "Free" : `₹${c.price}`}</td>
                  <td style={{ padding: "12px 18px" }}>{c.students}</td>
                  <td style={{ padding: "12px 18px" }}><Badge bg="#dcfce7" text="#15803d">Published</Badge></td>
                  <td style={{ padding: "12px 18px", display: "flex", gap: 6 }}>
                    <Btn size="sm" variant="warning">Unpublish</Btn>
                    <Btn size="sm" variant="danger">Delete</Btn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ── App Shell ───────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [loggedIn, setLoggedIn] = useState(null);

  const navLinks = [
    { label: "Courses", page: "courses" },
    ...(loggedIn ? [{ label: "Dashboard", page: loggedIn === "admin" ? "adminDash" : "dashboard" }] : []),
    ...(loggedIn === "admin" ? [{ label: "Admin", page: "adminDash" }] : []),
  ];

  return (
    <div style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", minHeight: "100vh", background: "#fff", color: C.dark }}>
      {/* Navbar */}
      <nav style={{ background: C.dark, borderBottom: `1px solid rgba(255,107,53,0.2)`, position: "sticky", top: 0, zIndex: 100, boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 28px", display: "flex", alignItems: "center", height: 65, gap: 32 }}>
          <span onClick={() => setPage("home")} style={{ fontSize: 20, fontWeight: 900, cursor: "pointer", background: C.gradient1, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            📚 E-Learn Portal
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 24, flex: 1 }}>
            {navLinks.map(l => (
              <span key={l.page} onClick={() => setPage(l.page)} style={{ fontWeight: 600, fontSize: 14, cursor: "pointer", color: page === l.page ? C.primary : "#94a3b8", borderBottom: page === l.page ? `2px solid ${C.primary}` : "2px solid transparent", paddingBottom: 2, transition: "all .15s" }}>{l.label}</span>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            {loggedIn ? (
              <>
                <span style={{ fontSize: 13, color: "#64748b" }}>👤 {loggedIn === "admin" ? "Admin" : "Arjun"}</span>
                <Btn size="sm" variant="outline" style={{ borderColor: "#475569", color: "#94a3b8" }} onClick={() => { setLoggedIn(null); setPage("home"); }}>Logout</Btn>
              </>
            ) : (
              <>
                <Btn size="sm" variant="outline" style={{ borderColor: C.primary, color: C.primary }} onClick={() => setPage("login")}>Login</Btn>
                <Btn size="sm" onClick={() => setPage("register")}>Register Free</Btn>
              </>
            )}
          </div>
        </div>
      </nav>

      {page === "home" && <HomePage setPage={setPage} />}
      {page === "courses" && <CoursesPage setPage={setPage} />}
      {page === "courseDetail" && <CourseDetailPage setPage={setPage} />}
      {page === "login" && <LoginPage setPage={setPage} setLoggedIn={setLoggedIn} />}
      {page === "register" && <RegisterPage setPage={setPage} />}
      {page === "dashboard" && <DashboardPage setPage={setPage} />}
      {page === "adminDash" && <AdminDashPage setPage={setPage} />}
    </div>
  );
}
