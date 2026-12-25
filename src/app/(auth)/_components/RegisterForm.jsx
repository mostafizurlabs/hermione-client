
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  User,
  Mail,
  Image as ImageIcon,
  Lock,
  Eye,
  EyeOff,
  X,
  Check,
  ArrowRight,
  HeartHandshake,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const rules = [
  {
    id: "upper",
    label: "At least one uppercase letter (A-Z)",
    test: (v) => /[A-Z]/.test(v),
  },
  {
    id: "lower",
    label: "At least one lowercase letter (a-z)",
    test: (v) => /[a-z]/.test(v),
  },
  {
    id: "length",
    label: "Minimum 6 characters length",
    test: (v) => v.length >= 6,
  },
];

const inputWrap =
  "relative flex items-center rounded-xl border border-slate-200 bg-slate-50 shadow-sm transition focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900";

const inputBase =
  "w-full bg-transparent py-3 pl-10 pr-3 text-sm text-slate-800 placeholder:text-slate-400 outline-none dark:text-white dark:placeholder:text-slate-500";

const iconBase =
  "pointer-events-none absolute left-3.5 h-4 w-4 text-slate-500";

export default function RegisterForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    photoURL: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const allValid = rules.every((r) => r.test(form.password));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!allValid) {
      toast.error(
        "Password must have an uppercase letter, a lowercase letter and at least 6 characters."
      );
      return;
    }

    setError("");
    setLoading(true);

    try {
      const { error } = await authClient.signUp.email({
        name: form.name,
        email: form.email,
        password: form.password,
        image: form.photoURL || undefined,
        callbackURL: "/",
      });

      if (error) {
        throw new Error(error.message);
      }

      toast.success("Registration successful!");

      router.push("/");
      router.refresh();
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.";

      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-[#1c1c1b]">
      {/* Header */}
      <div className="mb-8 flex flex-col items-center text-center">
        {/* Same Logo as Navbar and Login Page */}
        <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
          <HeartHandshake size={30} />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Create Account
        </h1>

        <p className="mt-2 text-xs text-slate-500">
          Join the community and start driving social change
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Full Name */}
        <div>
          <label
            htmlFor="name"
            className="mb-2 block text-xs font-bold text-slate-900 dark:text-slate-200"
          >
            Full Name
          </label>

          <div className={inputWrap}>
            <User className={iconBase} />

            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Name"
              className={inputBase}
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-xs font-bold text-slate-900 dark:text-slate-200"
          >
            Email Address
          </label>

          <div className={inputWrap}>
            <Mail className={iconBase} />

            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className={inputBase}
            />
          </div>
        </div>

        {/* Photo URL */}
        <div>
          <label
            htmlFor="photoURL"
            className="mb-2 block text-xs font-bold text-slate-900 dark:text-slate-200"
          >
            Profile Photo URL
          </label>

          <div className={inputWrap}>
            <ImageIcon className={iconBase} />

            <input
              id="photoURL"
              name="photoURL"
              type="url"
              value={form.photoURL}
              onChange={handleChange}
              placeholder="https://images.unsplash.com/..."
              className={inputBase}
            />
          </div>

          <p className="mt-1.5 text-[10px] text-slate-500">
            Optional: Leave empty for default avatar
          </p>
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-xs font-bold text-slate-900 dark:text-slate-200"
          >
            Password
          </label>

          <div className={inputWrap}>
            <Lock className={iconBase} />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••••"
              className={`${inputBase} pr-10`}
            />

            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 text-slate-500 hover:text-slate-800"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* Password Rules */}
          <ul className="mt-3 space-y-1.5">
            {rules.map((r) => {
              const ok = r.test(form.password);

              return (
                <li
                  key={r.id}
                  className={`flex items-center gap-2 text-[11px] transition-colors ${
                    ok ? "text-teal-600" : "text-slate-500"
                  }`}
                >
                  {ok ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <X className="h-3 w-3" />
                  )}

                  {r.label}
                </li>
              );
            })}
          </ul>
        </div>

        {/* Error Message */}
        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600"
          >
            {error}
          </p>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 py-3 text-sm font-bold text-white shadow-md transition hover:bg-teal-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Registering..." : "Register"}

          {!loading && <ArrowRight className="h-4 w-4" />}
        </button>
      </form>

      {/* Login Link */}
      <p className="mt-5 text-center text-[11px] text-slate-500">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-bold text-teal-600 hover:underline"
        >
          Login here
        </Link>
      </p>
    </div>
  );
}
