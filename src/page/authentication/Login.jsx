"use client";

import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa6";
import { toast } from "react-toastify";
import RiveOwlMascot from "../../components/RiveOwlMascot";
import { AuthContext } from "../../provider/AuthProvider";

const Login = () => {
  const { userLogin, googleSignIn, handleGithubLogin, resetPassword } =
    useContext(AuthContext);
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [emailInput, setEmailInput] = useState("");

  const getRedirectPath = () => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      return params.get("redirect") || "/";
    }
    return "/";
  };

  const getFriendlyError = (err) => {
    const code = err?.code || "";
    if (code === "auth/invalid-credential" || code === "auth/wrong-password") {
      return "Incorrect email or password. Please try again.";
    }
    if (code === "auth/user-not-found") {
      return "No account found with this email. Please create an account.";
    }
    if (code === "auth/too-many-requests") {
      return "Too many attempts. Please wait a moment and try again.";
    }
    if (code === "auth/popup-closed-by-user") {
      return "Sign-in popup was closed before completing.";
    }
    if (code === "auth/unauthorized-domain") {
      return "This domain is not authorized in Firebase Auth settings.";
    }
    return err?.message || "Sign in failed. Please try again.";
  };

  const handleForgotPassword = async () => {
    const email = emailInput.trim();
    if (!email) {
      toast.info("Please enter your email address above first.");
      return;
    }
    try {
      await resetPassword(email);
      toast.success("Password reset link sent! Please check your email inbox.");
    } catch (err) {
      toast.error(getFriendlyError(err));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value.trim();
    const password = form.password.value;

    setIsLoading(true);
    userLogin(email, password)
      .then(() => {
        toast.success("Welcome back! Login successful.");
        router.replace(getRedirectPath());
      })
      .catch((err) => {
        toast.error(getFriendlyError(err));
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const googleLogIngHandler = () => {
    setIsLoading(true);
    googleSignIn()
      .then(() => {
        toast.success("Signed in with Google!");
        router.replace(getRedirectPath());
      })
      .catch((err) => {
        toast.error(getFriendlyError(err));
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const githubLogIngHandler = () => {
    setIsLoading(true);
    handleGithubLogin()
      .then(() => {
        toast.success("Signed in with GitHub!");
        router.replace(getRedirectPath());
      })
      .catch((err) => {
        toast.error(getFriendlyError(err));
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <section className="relative min-h-[calc(100vh-76px)] bg-cream py-10 sm:py-16 px-4 sm:px-6 flex items-center justify-center overflow-hidden">
      {/* Subtle Ambient Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-honey-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-royal-100/60 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-5xl animate-fade-up">
        <div className="rounded-[32px] bg-[#FDFBF9] border border-[#EAE2D8] shadow-[0_24px_64px_-16px_rgba(12,23,59,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Animated StudyHive Brand Panel */}
          <div className="lg:col-span-5 relative bg-gradient-to-b from-[#0842B4] via-[#063192] to-[#042370] text-white p-8 sm:p-10 flex flex-col justify-between overflow-hidden">
            {/* Soft Underwater Bubbles */}
            <svg
              aria-hidden="true"
              viewBox="0 0 320 420"
              fill="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
            >
              <circle cx="52" cy="70" r="18" stroke="#93C5FD" strokeWidth="1.5" />
              <circle cx="270" cy="110" r="10" stroke="#93C5FD" strokeWidth="1.5" />
              <circle cx="245" cy="340" r="24" stroke="#93C5FD" strokeWidth="1.5" />
              <circle cx="70" cy="310" r="8" fill="#93C5FD" />
            </svg>

            <div className="relative z-10 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold text-[#FFE082]">
                <Sparkles className="w-3.5 h-3.5" />
                Welcome back to StudyHive
              </span>
              <h1 className="font-display text-3xl sm:text-[2.1rem] font-extrabold leading-[1.12] tracking-tight">
                Pick up right where you{" "}
                <span className="text-[#FFC93C]">left off.</span>
              </h1>
              <p className="text-sm text-[#DCE9FF] leading-relaxed">
                Access your booked live sessions, tutor-shared study materials,
                and personal notes dashboard in seconds.
              </p>
            </div>

            {/* Rive-Style Rigged Owl Mascot (covers eyes when typing password!) */}
            <div className="relative z-10 mt-10 mb-6 pt-4 flex justify-center">
              <RiveOwlMascot
                variant="auth"
                coverEyes={passwordFocused}
                className="w-40 sm:w-44 h-auto drop-shadow-[0_18px_24px_rgba(2,14,54,0.45)]"
              />
            </div>

            {/* Trust Perks */}
            <ul className="relative z-10 space-y-2.5 text-xs sm:text-[13px] text-[#DCE9FF]">
              {[
                "1,200+ verified subject tutors",
                "Instant access to notes & materials",
                "Flexible live & recorded sessions",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#FFC93C] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Clean Animated Form Panel */}
          <div className="lg:col-span-7 p-7 sm:p-11 md:p-12">
            <div className="mb-8">
              <p
                style={{
                  fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
                }}
                className="text-2xl text-honey-500 mb-1"
              >
                Good to see you!
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
                Sign in to your account
              </h2>
              <div className="h-1 w-14 bg-honey-500 rounded-full mt-3" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="login-email"
                  className="block text-[13px] font-bold text-[#0C173B] mb-2"
                >
                  Email Address
                </label>
                <div className="relative group">
                  <Mail className="w-4 h-4 text-[#7D89A3] group-focus-within:text-royal-600 transition-colors absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="your.email@example.com"
                    className="w-full h-12 pl-11 pr-4 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] placeholder:text-[#8C96AA] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    htmlFor="password"
                    className="block text-[13px] font-bold text-[#0C173B]"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-xs font-bold text-royal-600 hover:text-royal-700 hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative group">
                  <Lock className="w-4 h-4 text-[#7D89A3] group-focus-within:text-royal-600 transition-colors absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    placeholder="Enter your password"
                    className="w-full h-12 pl-11 pr-12 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] placeholder:text-[#8C96AA] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#7D89A3] hover:text-[#0C173B] hover:bg-cream transition-colors"
                  >
                    {showPassword ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 rounded-full bg-royal-600 hover:bg-royal-700 disabled:opacity-60 text-white text-[15px] font-bold transition-all duration-300 shadow-[0_12px_26px_-8px_rgba(59,123,248,0.5)] hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-dashed border-[#DFD8CC]" />
                </div>
                <div className="relative flex justify-center text-xs font-semibold">
                  <span className="px-3 bg-[#FDFBF9] text-[#7D89A3]">
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <button
                  type="button"
                  onClick={googleLogIngHandler}
                  disabled={isLoading}
                  className="h-11 flex items-center justify-center gap-2.5 bg-white hover:bg-[#FDF0DC]/50 text-[#0C173B] border border-[#E2DCD2] rounded-full text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                >
                  <FaGoogle className="text-honey-500" />
                  <span>Google</span>
                </button>
                <button
                  type="button"
                  onClick={githubLogIngHandler}
                  disabled={isLoading}
                  className="h-11 flex items-center justify-center gap-2.5 bg-white hover:bg-[#FDF0DC]/50 text-[#0C173B] border border-[#E2DCD2] rounded-full text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                >
                  <FaGithub className="text-[#0C173B]" />
                  <span>GitHub</span>
                </button>
              </div>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm text-[#475573]">
                New to StudyHive?{" "}
                <Link
                  href="/register"
                  className="text-royal-600 hover:text-royal-700 font-bold underline underline-offset-4 decoration-royal-400/50 transition-colors"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
