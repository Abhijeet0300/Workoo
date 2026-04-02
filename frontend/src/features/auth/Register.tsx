import type React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { RegisterEmployeeResponse } from "./responses/RegisterEmployeeResponse";
import { registerEmployee } from "../api/Api";
import { PageNavigation } from "../../common/utils/PageNavigation";

interface FormData {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  address: string;
  role: string;
  designation: string;
  reportingManagerId: string;
  status: string;
  skills: string[];
  projects: string[];
}

const STEPS = ["Personal", "Work Info", "Skills & Projects"];

const inputClass =
  "w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/60 focus:border-blue-400 transition-all duration-200";

const labelClass = "block text-sm font-medium text-slate-700 mb-1.5";

interface TagInputProps {
  id: string;
  tags: string[];
  inputValue: string;
  placeholder: string;
  onChange: (val: string) => void;
  onAdd: (val: string) => void;
  onRemove: (tag: string) => void;
  onRemoveLast: () => void;
}

const TagInput: React.FC<TagInputProps> = ({
  id, tags, inputValue, placeholder, onChange, onAdd, onRemove, onRemoveLast,
}) => (
  <div
    className="min-h-[46px] flex flex-wrap gap-2 items-center px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus-within:ring-2 focus-within:ring-blue-400/60 focus-within:border-blue-400 transition-all duration-200 cursor-text"
    onClick={() => document.getElementById(id)?.focus()}
  >
    {tags.map((tag) => (
      <span
        key={tag}
        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-blue-100 text-blue-700 text-xs font-medium"
      >
        {tag}
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onRemove(tag); }}
          className="text-blue-400 hover:text-blue-700 transition-colors leading-none"
        >
          ×
        </button>
      </span>
    ))}
    <input
      id={id}
      type="text"
      value={inputValue}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === ",") {
          e.preventDefault();
          onAdd(inputValue.replace(/,$/, ""));
        } else if (e.key === "Backspace" && inputValue === "") {
          onRemoveLast();
        }
      }}
      onBlur={() => { onAdd(inputValue); onChange(""); }}
      placeholder={tags.length === 0 ? placeholder : ""}
      className="flex-1 min-w-[120px] bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
    />
  </div>
);

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: "",
    role: "",
    designation: "",
    reportingManagerId: "",
    status: "active",
    skills: [],
    projects: [],
  });

  const [skillInput, setSkillInput] = useState("");
  const [projectInput, setProjectInput] = useState("");

  const addTag = (field: "skills" | "projects", value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    setForm((prev) => ({
      ...prev,
      [field]: prev[field].includes(trimmed) ? prev[field] : [...prev[field], trimmed],
    }));
  };

  const removeTag = (field: "skills" | "projects", tag: string) =>
    setForm((prev) => ({ ...prev, [field]: prev[field].filter((t) => t !== tag) }));


  const payload = {
    name: form.name,
    email: form.email,
    phone: form.phone,
    password: form.password,
    address: form.address,
    role: form.role,
    designation: form.designation,
    reportingManagerId: form.reportingManagerId,
    status: form.status,
    skills: form.skills,
    projects: form.projects,
  }

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < STEPS.length - 1) setStep((s) => s + 1);
    else handleSubmit();
  };

  const handleSubmit = async () => {
    setLoading(true);
    try{
        const response : RegisterEmployeeResponse = await registerEmployee(payload);
        if(response.success) {
            alert(response.message);
        } else {
            alert(response.message)
        }
        setLoading(false);
    } catch(error : any) {
        alert(error.message);
        setLoading(false);
    }
  };

  // ── Icons ──────────────────────────────────────────────────────────────
  const Icon = ({ d, d2 }: { d: string; d2?: string }) => (
    <span className="absolute inset-y-0 left-3 flex items-center text-slate-400 pointer-events-none">
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
        {d2 && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d2} />}
      </svg>
    </span>
  );

  // ── Step panels ────────────────────────────────────────────────────────
  const StepOne = (
    <div className="space-y-4">
      {/* Name */}
      <div>
        <label className={labelClass}>Full Name</label>
        <div className="relative">
          <Icon d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          <input id="reg-name" type="text" required placeholder="John Doe" value={form.name} onChange={set("name")} className={inputClass} />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className={labelClass}>Email Address</label>
        <div className="relative">
          <Icon d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
          <input id="reg-email" type="email" required placeholder="you@example.com" value={form.email} onChange={set("email")} className={inputClass} />
        </div>
      </div>

      {/* Phone */}
      <div>
        <label className={labelClass}>Phone Number</label>
        <div className="relative">
          <Icon d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          <input id="reg-phone" type="tel" required placeholder="+91 98765 43210" value={form.phone} onChange={set("phone")} className={inputClass} />
        </div>
      </div>

      {/* Password */}
      <div>
        <label className={labelClass}>Password</label>
        <div className="relative">
          <Icon d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          <input
            id="reg-password"
            type={showPassword ? "text" : "password"}
            required
            placeholder="••••••••"
            value={form.password}
            onChange={set("password")}
            className={`${inputClass} pr-11`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {showPassword ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" />
              ) : (
                <>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Confirm Password */}
      <div>
        <label className={labelClass}>Confirm Password</label>
        <div className="relative">
          <Icon d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          <input id="reg-confirm-password" type="password" required placeholder="••••••••" value={form.confirmPassword} onChange={set("confirmPassword")} className={inputClass} />
        </div>
      </div>
    </div>
  );

  const StepTwo = (
    <div className="space-y-4">
      {/* Role */}
      <div>
        <label className={labelClass}>Role</label>
        <div className="relative">
          <Icon d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
          <select
            id="reg-role"
            required
            value={form.role}
            onChange={set("role")}
            className={`${inputClass} appearance-none`}
          >
            <option value="">Select role…</option>
            <option value="REGULAR_EMPLOYEE">Regular Employee</option>
            <option value="MANAGER">Manager</option>
            <option value="SENIOR_MANAGER">Senior Manager</option>
          </select>
        </div>
      </div>

      {/* Designation */}
      <div>
        <label className={labelClass}>Designation</label>
        <div className="relative">
          <Icon d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          <input
            id="reg-designation"
            type="text"
            required
            placeholder="e.g. Software Engineer"
            value={form.designation}
            onChange={set("designation")}
            className={inputClass}
          />
        </div>
      </div>

      {/* Reporting Manager ID */}
      <div>
        <label className={labelClass}>
          Reporting Manager ID{" "}
          <span className="text-slate-400 font-normal">(optional)</span>
        </label>
        <div className="relative">
          <Icon d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
          <input
            id="reg-manager"
            type="text"
            placeholder="Manager's employee ID"
            value={form.reportingManagerId}
            onChange={set("reportingManagerId")}
            className={inputClass}
          />
        </div>
      </div>

      {/* Status */}
      <div>
        <label className={labelClass}>Status</label>
        <div className="relative">
          <Icon d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          <select
            id="reg-status"
            value={form.status}
            onChange={set("status")}
            className={`${inputClass} appearance-none`}
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="on_notice_period">On Notice Period</option>
          </select>
        </div>
      </div>

      {/* Address */}
      <div>
        <label className={labelClass}>Address</label>
        <div className="relative">
          <span className="absolute top-3 left-3 text-slate-400 pointer-events-none">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </span>
          <textarea
            id="reg-address"
            rows={2}
            placeholder="123 Main Street, City, State"
            value={form.address}
            onChange={set("address")}
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400/60 focus:border-blue-400 transition-all duration-200 resize-none"
          />
        </div>
      </div>
    </div>
  );

  const StepThree = (
    <div className="space-y-4">
      <p className="text-sm text-slate-500 bg-blue-50 border border-blue-100 rounded-xl px-4 py-3">
        Type a value and press <kbd className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 font-mono text-xs">Enter</kbd> or{" "}
        <kbd className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 font-mono text-xs">,</kbd> to add. Click × to remove.
      </p>

      {/* Skills */}
      <div>
        <label className={labelClass}>Skills</label>
        <TagInput
          id="reg-skills"
          tags={form.skills}
          inputValue={skillInput}
          placeholder="React, TypeScript, Java…"
          onChange={setSkillInput}
          onAdd={(val) => { addTag("skills", val); setSkillInput(""); }}
          onRemove={(tag) => removeTag("skills", tag)}
          onRemoveLast={() => setForm((p) => ({ ...p, skills: p.skills.slice(0, -1) }))}
        />
      </div>

      {/* Projects */}
      <div>
        <label className={labelClass}>Projects</label>
        <TagInput
          id="reg-projects"
          tags={form.projects}
          inputValue={projectInput}
          placeholder="Employee Portal, E-Commerce App…"
          onChange={setProjectInput}
          onAdd={(val) => { addTag("projects", val); setProjectInput(""); }}
          onRemove={(tag) => removeTag("projects", tag)}
          onRemoveLast={() => setForm((p) => ({ ...p, projects: p.projects.slice(0, -1) }))}
        />
      </div>
    </div>
  );

  const panels = [StepOne, StepTwo, StepThree];

  return (
    <div className="min-h-screen min-w-screen flex items-center justify-center bg-white px-4 py-10">
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-200/60 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/40 rounded-full blur-3xl" />
      </div>

      {/* Card */}
      <div className="relative w-full max-w-lg bg-white border border-blue-100 rounded-2xl shadow-2xl shadow-blue-200/60 p-8">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 shadow-lg shadow-blue-300/40 mb-4">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-black! tracking-tight">Create Account</h1>
          <p className="text-sm text-slate-500 mt-1">Fill in your details to get started</p>
        </div>

        {/* Step indicator */}
        <div className="flex items-center gap-2 mb-6">
          {STEPS.map((label, i) => (
            <div key={label} className="flex-1 flex flex-col items-center gap-1">
              <div
                className={`w-full h-1.5 rounded-full transition-all duration-300 ${
                  i <= step ? "bg-blue-600" : "bg-slate-200"
                }`}
              />
              <span className={`text-xs font-medium transition-colors duration-200 ${i === step ? "text-blue-600" : i < step ? "text-blue-400" : "text-slate-400"}`}>
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={next} className="space-y-5">
          {panels[step]}

          <div className="flex gap-3 pt-1">
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="flex-1 py-3 px-4 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                ← Back
              </button>
            )}

            <button
              id="reg-next"
              type="submit"
              disabled={loading}
              className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-lg shadow-blue-300/40 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Registering…
                </>
              ) : step < STEPS.length - 1 ? (
                "Next →"
              ) : (
                "Create Account"
              )}
            </button>
          </div>
        </form>

        {/* Divider */}
        <div className="relative flex items-center gap-3 mt-5">
          <div className="flex-1 h-px bg-slate-200" />
          <span className="text-xs text-slate-400">or</span>
          <div className="flex-1 h-px bg-slate-200" />
        </div>

        {/* Back to login */}
        <button
          id="go-to-login"
          type="button"
          onClick={() => navigate(PageNavigation.LOGIN)}
          className="w-full mt-4 py-3 px-4 rounded-xl border border-blue-200 bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Already have an account? Sign in
        </button>
      </div>
    </div>
  );
};

export default Register;
