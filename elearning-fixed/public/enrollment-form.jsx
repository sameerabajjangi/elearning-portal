import { useState } from "react";

const COURSE = {
  title: "UI/UX Design Masterclass",
  instructor: "Sara Khan",
  level: "Intermediate",
  price: 799,
  duration: "6 weeks",
  lessons: 32,
  emoji: "🎨",
};

const STEPS = ["Personal Info", "Course Preferences", "Payment", "Confirm"];

function ProgressBar({ step }) {
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 36 }}>
      {STEPS.map((label, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : "none" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 800, fontSize: 14, transition: "all .3s",
              background: i < step ? "#6c63ff" : i === step ? "#6c63ff" : "#e8e8f5",
              color: i <= step ? "#fff" : "#aaa",
              boxShadow: i === step ? "0 0 0 4px #6c63ff33" : "none"
            }}>
              {i < step ? "✓" : i + 1}
            </div>
            <span style={{ fontSize: 11, fontWeight: 600, color: i <= step ? "#6c63ff" : "#aaa", whiteSpace: "nowrap" }}>{label}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div style={{ flex: 1, height: 2, background: i < step ? "#6c63ff" : "#e8e8f5", margin: "0 8px", marginBottom: 20, transition: "background .3s" }} />
          )}
        </div>
      ))}
    </div>
  );
}

function Input({ label, name, type = "text", value, onChange, placeholder, required, hint }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: "block", fontWeight: 700, fontSize: 13, marginBottom: 6, color: "#1e1b2e" }}>
        {label} {required && <span style={{ color: "#ef4444" }}>*</span>}
      </label>
      <input
        type={type} name={name} value={value} onChange={onChange}
        placeholder={placeholder} required={required}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          width: "100%", padding: "11px 14px", borderRadius: 10, fontSize: 14,
          border: `2px solid ${focused ? "#6c63ff" : "#e0e0f0"}`,
          outline: "none", fontFamily: "inherit", boxSizing: "border-box",
          background: focused ? "#faf9ff" : "#fff", transition: "all .2s"
        }}
      />
      {hint && <p style={{ fontSize: 11, color: "#9ca3af", marginTop: 4 }}>{hint}</p>}
    </div>
  );
}

function Select({ label, name, value, onChange, options, required }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: "block", fontWeight: 700, fontSize: 13, marginBottom: 6, color: "#1e1b2e" }}>
        {label} {required && <span style={{ color: "#ef4444" }}>*</span>}
      </label>
      <select
        name={name} value={value} onChange={onChange} required={required}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          width: "100%", padding: "11px 14px", borderRadius: 10, fontSize: 14,
          border: `2px solid ${focused ? "#6c63ff" : "#e0e0f0"}`,
          outline: "none", fontFamily: "inherit", background: focused ? "#faf9ff" : "#fff",
          transition: "all .2s", appearance: "none", cursor: "pointer"
        }}
      >
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function RadioGroup({ label, name, value, onChange, options }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: "block", fontWeight: 700, fontSize: 13, marginBottom: 10, color: "#1e1b2e" }}>{label}</label>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
        {options.map(o => (
          <label key={o.value} style={{
            display: "flex", alignItems: "center", gap: 10, padding: "12px 14px",
            borderRadius: 10, border: `2px solid ${value === o.value ? "#6c63ff" : "#e0e0f0"}`,
            background: value === o.value ? "#f5f3ff" : "#fff", cursor: "pointer", transition: "all .2s"
          }}>
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={onChange} style={{ accentColor: "#6c63ff" }} />
            <span style={{ fontSize: 13, fontWeight: value === o.value ? 700 : 500, color: value === o.value ? "#6c63ff" : "#1e1b2e" }}>
              {o.icon} {o.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}

function CourseSummaryCard() {
  return (
    <div style={{ background: "linear-gradient(135deg, #6c63ff, #5a52d5)", borderRadius: 16, padding: 24, color: "#fff", marginBottom: 28 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 60, height: 60, borderRadius: 14, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>
          {COURSE.emoji}
        </div>
        <div>
          <p style={{ fontSize: 11, opacity: .75, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 4 }}>Enrolling in</p>
          <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 4 }}>{COURSE.title}</h3>
          <p style={{ fontSize: 13, opacity: .8 }}>by {COURSE.instructor} · {COURSE.level}</p>
        </div>
      </div>
      <div style={{ display: "flex", gap: 20, marginTop: 18, borderTop: "1px solid rgba(255,255,255,0.2)", paddingTop: 16 }}>
        {[["📖", `${COURSE.lessons} lessons`], ["⏱", COURSE.duration], ["💰", `₹${COURSE.price}`]].map(([icon, val]) => (
          <div key={val} style={{ fontSize: 13, opacity: .9 }}>{icon} {val}</div>
        ))}
      </div>
    </div>
  );
}

export default function EnrollmentForm() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "", email: "", phone: "", dob: "",
    gender: "", city: "", education: "",
    experience: "intermediate", goal: "", hearAbout: "",
    paymentMethod: "upi", upiId: "", cardNumber: "", cardName: "", expiry: "", cvv: "",
    agree: false,
  });
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => {
    const val = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm(f => ({ ...f, [k]: val }));
    setErrors(er => ({ ...er, [k]: "" }));
  };

  const validateStep = () => {
    const e = {};
    if (step === 0) {
      if (!form.fullName.trim()) e.fullName = "Name is required";
      if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
      if (!form.phone.match(/^\d{10}$/)) e.phone = "Enter valid 10-digit phone";
    }
    if (step === 2) {
      if (form.paymentMethod === "upi" && !form.upiId.trim()) e.upiId = "UPI ID is required";
      if (form.paymentMethod === "card") {
        if (!form.cardNumber.replace(/\s/g, "").match(/^\d{16}$/)) e.cardNumber = "Enter valid 16-digit card number";
        if (!form.cardName.trim()) e.cardName = "Cardholder name required";
        if (!form.expiry.match(/^\d{2}\/\d{2}$/)) e.expiry = "Format: MM/YY";
        if (!form.cvv.match(/^\d{3}$/)) e.cvv = "3-digit CVV required";
      }
    }
    if (step === 3 && !form.agree) e.agree = "Please accept the terms";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => { if (validateStep()) setStep(s => s + 1); };
  const back = () => setStep(s => s - 1);
  const submit = () => { if (validateStep()) setSubmitted(true); };

  const fieldError = (k) => errors[k] ? (
    <p style={{ color: "#ef4444", fontSize: 12, marginTop: -14, marginBottom: 14 }}>⚠ {errors[k]}</p>
  ) : null;

  if (submitted) {
    return (
      <div style={{ minHeight: "100vh", background: "#f5f3ff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Segoe UI', sans-serif" }}>
        <div style={{ background: "#fff", borderRadius: 20, padding: "52px 44px", maxWidth: 480, width: "100%", textAlign: "center", boxShadow: "0 8px 40px rgba(108,99,255,0.15)" }}>
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#6c63ff,#5a52d5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36, margin: "0 auto 20px" }}>✓</div>
          <h2 style={{ fontSize: 26, fontWeight: 900, color: "#1e1b2e", marginBottom: 10 }}>You're Enrolled!</h2>
          <p style={{ color: "#6c757d", marginBottom: 24 }}>Welcome to <strong>{COURSE.title}</strong>. A confirmation has been sent to <strong>{form.email}</strong>.</p>
          <div style={{ background: "#f5f3ff", borderRadius: 12, padding: "16px 20px", textAlign: "left", marginBottom: 28 }}>
            {[["Student", form.fullName], ["Course", COURSE.title], ["Amount Paid", `₹${COURSE.price}`], ["Payment", form.paymentMethod.toUpperCase()]].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #e8e8f5", fontSize: 13 }}>
                <span style={{ color: "#6c757d" }}>{k}</span>
                <span style={{ fontWeight: 700 }}>{v}</span>
              </div>
            ))}
          </div>
          <button onClick={() => { setSubmitted(false); setStep(0); setForm({ fullName:"",email:"",phone:"",dob:"",gender:"",city:"",education:"",experience:"intermediate",goal:"",hearAbout:"",paymentMethod:"upi",upiId:"",cardNumber:"",cardName:"",expiry:"",cvv:"",agree:false }); }}
            style={{ background: "#6c63ff", color: "#fff", border: "none", borderRadius: 10, padding: "12px 28px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
            Enroll in Another Course
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: "100vh", background: "#f5f3ff", fontFamily: "'Segoe UI', sans-serif", padding: "32px 16px" }}>
      <div style={{ maxWidth: 560, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#6c63ff", letterSpacing: 1.5, textTransform: "uppercase", marginBottom: 6 }}>📚 E-Learn Portal</div>
          <h1 style={{ fontSize: 26, fontWeight: 900, color: "#1e1b2e", marginBottom: 4 }}>Course Enrollment</h1>
          <p style={{ color: "#6c757d", fontSize: 14 }}>Complete the form below to secure your spot</p>
        </div>

        <div style={{ background: "#fff", borderRadius: 20, padding: "32px 36px", boxShadow: "0 8px 40px rgba(108,99,255,0.1)" }}>
          <ProgressBar step={step} />
          <CourseSummaryCard />

          {/* Step 1: Personal Info */}
          {step === 0 && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20, color: "#1e1b2e" }}>Personal Information</h2>
              <Input label="Full Name" name="fullName" value={form.fullName} onChange={set("fullName")} placeholder="e.g. Arjun Mehta" required />
              {fieldError("fullName")}
              <Input label="Email Address" name="email" type="email" value={form.email} onChange={set("email")} placeholder="arjun@example.com" required hint="Confirmation will be sent here" />
              {fieldError("email")}
              <Input label="Phone Number" name="phone" type="tel" value={form.phone} onChange={set("phone")} placeholder="10-digit mobile number" required />
              {fieldError("phone")}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <Input label="Date of Birth" name="dob" type="date" value={form.dob} onChange={set("dob")} />
                <Select label="Gender" name="gender" value={form.gender} onChange={set("gender")} options={[
                  { value: "", label: "Select gender" },
                  { value: "male", label: "Male" },
                  { value: "female", label: "Female" },
                  { value: "other", label: "Other" },
                  { value: "prefer_not", label: "Prefer not to say" }
                ]} />
              </div>
              <Input label="City" name="city" value={form.city} onChange={set("city")} placeholder="e.g. Mumbai" />
            </div>
          )}

          {/* Step 2: Course Preferences */}
          {step === 1 && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20, color: "#1e1b2e" }}>Course Preferences</h2>
              <Select label="Highest Education" name="education" value={form.education} onChange={set("education")} options={[
                { value: "", label: "Select education" },
                { value: "high_school", label: "High School" },
                { value: "diploma", label: "Diploma" },
                { value: "bachelors", label: "Bachelor's Degree" },
                { value: "masters", label: "Master's Degree" },
                { value: "other", label: "Other" },
              ]} />
              <RadioGroup label="Your Experience Level" name="experience" value={form.experience} onChange={set("experience")} options={[
                { value: "beginner", label: "Beginner", icon: "🌱" },
                { value: "intermediate", label: "Intermediate", icon: "🚀" },
                { value: "advanced", label: "Advanced", icon: "⚡" },
                { value: "expert", label: "Expert", icon: "🏆" },
              ]} />
              <Select label="Your Goal" name="goal" value={form.goal} onChange={set("goal")} options={[
                { value: "", label: "Why are you taking this course?" },
                { value: "job", label: "🎯 Get a job in design" },
                { value: "freelance", label: "💼 Start freelancing" },
                { value: "skills", label: "📈 Improve current skills" },
                { value: "interest", label: "❤️ Personal interest" },
                { value: "business", label: "🏢 Grow my business" },
              ]} />
              <Select label="How did you hear about us?" name="hearAbout" value={form.hearAbout} onChange={set("hearAbout")} options={[
                { value: "", label: "Select option" },
                { value: "google", label: "Google Search" },
                { value: "social", label: "Social Media" },
                { value: "friend", label: "Friend / Colleague" },
                { value: "youtube", label: "YouTube" },
                { value: "other", label: "Other" },
              ]} />
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 2 && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20, color: "#1e1b2e" }}>Payment Details</h2>
              <div style={{ background: "#f5f3ff", borderRadius: 12, padding: "14px 18px", marginBottom: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 14, color: "#6c757d" }}>Amount to pay</span>
                <span style={{ fontSize: 22, fontWeight: 900, color: "#6c63ff" }}>₹{COURSE.price}</span>
              </div>
              <RadioGroup label="Payment Method" name="paymentMethod" value={form.paymentMethod} onChange={set("paymentMethod")} options={[
                { value: "upi", label: "UPI", icon: "📱" },
                { value: "card", label: "Credit / Debit Card", icon: "💳" },
                { value: "netbanking", label: "Net Banking", icon: "🏦" },
                { value: "wallet", label: "Wallet", icon: "👛" },
              ]} />

              {form.paymentMethod === "upi" && (
                <div>
                  <Input label="UPI ID" name="upiId" value={form.upiId} onChange={set("upiId")} placeholder="yourname@upi" required hint="e.g. arjun@oksbi or 9876543210@paytm" />
                  {fieldError("upiId")}
                </div>
              )}

              {form.paymentMethod === "card" && (
                <div>
                  <Input label="Card Number" name="cardNumber" value={form.cardNumber} onChange={set("cardNumber")} placeholder="1234 5678 9012 3456" />
                  {fieldError("cardNumber")}
                  <Input label="Cardholder Name" name="cardName" value={form.cardName} onChange={set("cardName")} placeholder="As on card" />
                  {fieldError("cardName")}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                    <div>
                      <Input label="Expiry" name="expiry" value={form.expiry} onChange={set("expiry")} placeholder="MM/YY" />
                      {fieldError("expiry")}
                    </div>
                    <div>
                      <Input label="CVV" name="cvv" type="password" value={form.cvv} onChange={set("cvv")} placeholder="•••" />
                      {fieldError("cvv")}
                    </div>
                  </div>
                </div>
              )}

              {form.paymentMethod === "netbanking" && (
                <Select label="Select Bank" name="bank" value={form.bank || ""} onChange={set("bank")} options={[
                  { value: "", label: "Choose your bank" },
                  { value: "sbi", label: "State Bank of India" },
                  { value: "hdfc", label: "HDFC Bank" },
                  { value: "icici", label: "ICICI Bank" },
                  { value: "axis", label: "Axis Bank" },
                  { value: "kotak", label: "Kotak Mahindra" },
                ]} />
              )}

              {form.paymentMethod === "wallet" && (
                <Select label="Select Wallet" name="wallet" value={form.wallet || ""} onChange={set("wallet")} options={[
                  { value: "", label: "Choose wallet" },
                  { value: "paytm", label: "Paytm" },
                  { value: "phonepe", label: "PhonePe" },
                  { value: "amazonpay", label: "Amazon Pay" },
                  { value: "mobikwik", label: "MobiKwik" },
                ]} />
              )}

              <div style={{ background: "#f0fdf4", borderRadius: 10, padding: "10px 14px", fontSize: 12, color: "#16a34a", display: "flex", gap: 8, alignItems: "center" }}>
                🔒 Your payment details are encrypted and secure
              </div>
            </div>
          )}

          {/* Step 4: Confirm */}
          {step === 3 && (
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 20, color: "#1e1b2e" }}>Confirm Enrollment</h2>
              <div style={{ background: "#f5f3ff", borderRadius: 14, padding: "20px 22px", marginBottom: 22 }}>
                <h3 style={{ fontSize: 14, fontWeight: 800, marginBottom: 14, color: "#6c63ff" }}>📋 Summary</h3>
                {[
                  ["Name", form.fullName || "—"],
                  ["Email", form.email || "—"],
                  ["Phone", form.phone || "—"],
                  ["City", form.city || "—"],
                  ["Course", COURSE.title],
                  ["Experience", form.experience || "—"],
                  ["Goal", form.goal || "—"],
                  ["Payment", form.paymentMethod?.toUpperCase() || "—"],
                  ["Amount", `₹${COURSE.price}`],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0", borderBottom: "1px solid #e8e8f5", fontSize: 13 }}>
                    <span style={{ color: "#6c757d" }}>{k}</span>
                    <span style={{ fontWeight: 700, color: "#1e1b2e", maxWidth: "55%", textAlign: "right" }}>{v}</span>
                  </div>
                ))}
              </div>
              <label style={{ display: "flex", gap: 12, alignItems: "flex-start", cursor: "pointer", marginBottom: 8 }}>
                <input type="checkbox" checked={form.agree} onChange={set("agree")} style={{ accentColor: "#6c63ff", marginTop: 2, width: 16, height: 16 }} />
                <span style={{ fontSize: 13, color: "#1e1b2e", lineHeight: 1.5 }}>
                  I agree to the <span style={{ color: "#6c63ff", fontWeight: 700 }}>Terms & Conditions</span> and <span style={{ color: "#6c63ff", fontWeight: 700 }}>Privacy Policy</span> of E-Learn Portal.
                </span>
              </label>
              {fieldError("agree")}
            </div>
          )}

          {/* Navigation */}
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 28, gap: 14 }}>
            {step > 0 ? (
              <button onClick={back} style={{ flex: 1, padding: "13px", borderRadius: 10, border: "2px solid #e0e0f0", background: "#fff", fontWeight: 700, fontSize: 14, cursor: "pointer", color: "#1e1b2e", fontFamily: "inherit" }}>
                ← Back
              </button>
            ) : <div style={{ flex: 1 }} />}
            {step < 3 ? (
              <button onClick={next} style={{ flex: 1, padding: "13px", borderRadius: 10, border: "none", background: "linear-gradient(135deg, #6c63ff, #5a52d5)", color: "#fff", fontWeight: 800, fontSize: 14, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 16px rgba(108,99,255,0.3)" }}>
                Continue →
              </button>
            ) : (
              <button onClick={submit} style={{ flex: 1, padding: "13px", borderRadius: 10, border: "none", background: "linear-gradient(135deg, #22c55e, #16a34a)", color: "#fff", fontWeight: 800, fontSize: 14, cursor: "pointer", fontFamily: "inherit", boxShadow: "0 4px 16px rgba(34,197,94,0.3)" }}>
                ✓ Confirm Enrollment
              </button>
            )}
          </div>

          <p style={{ textAlign: "center", fontSize: 11, color: "#aaa", marginTop: 18 }}>Step {step + 1} of {STEPS.length}</p>
        </div>
      </div>
    </div>
  );
}
