"use client";

import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import {
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  GraduationCap,
  Image as ImageIcon,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FaGoogle } from "react-icons/fa6";
import { toast } from "react-toastify";
import RiveOwlMascot from "../../components/RiveOwlMascot";
import { AuthContext } from "../../provider/AuthProvider";

const roles = [
  { id: "student", label: "Student", icon: BookOpen },
  { id: "tutor", label: "Tutor", icon: GraduationCap },
  { id: "admin", label: "Admin", icon: ShieldCheck },
];

const Register = () => {
  const {
    setUser,
    createUser,
    googleSignIn,
    handleGithubLogin,
    updateUserProfile,
  } = useContext(AuthContext);
  const router = useRouter();
  const queryClient = useQueryClient();
  const [showPassword, setShowPassword] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState("student");

  const getFriendlyError = (err) => {
    const code = err?.code || "";
    if (code === "auth/email-already-in-use") {
      return "This email is already registered. Please sign in instead.";
    }
    if (code === "auth/invalid-email") {
      return "Please enter a valid email address.";
    }
    if (code === "auth/weak-password") {
      return "Password is too weak. Use at least 6 characters.";
    }
    if (code === "auth/popup-closed-by-user") {
      return "Sign-up popup was closed before completing.";
    }
    if (code === "auth/unauthorized-domain") {
      return "This domain is not authorized in Firebase Auth settings.";
    }
    return err?.message || "Registration failed. Please try again.";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const form = new FormData(e.target);
    const name = (form.get("name") || "").toString().trim();
    const photoURL = (form.get("photo") || "").toString().trim();
    const email = (form.get("email") || "").toString().trim();
    const password = (form.get("password") || "").toString();
    const role = selectedRole;

    if (!role) {
      toast.error("Please select a role.");
      setIsLoading(false);
      return;
    }

    if (password.length < 6) {
      toast.error("Password must contain at least 6 characters.");
      setIsLoading(false);
      return;
    }

    if (!/(?=.*[a-z])(?=.*[A-Z])/.test(password)) {
      toast.error(
        "Password must include at least one uppercase and one lowercase letter."
      );
      setIsLoading(false);
      return;
    }

    try {
      const result = await createUser(email, password);
      await updateUserProfile(name, photoURL);

      const { data } = await axios.post("/api/users", {
        name,
        email,
        photo: photoURL,
        role,
      });

      // Immediately sync React Query role cache so Navbar & Dashboard routes see the exact role on first click
      queryClient.setQueryData(["role", email], role);
      await queryClient.invalidateQueries({ queryKey: ["role", email] });

      setUser({
        ...result.user,
        displayName: name,
        photoURL,
      });
      toast.success(data?.message || "Account created successfully!");
      router.push("/");
    } catch (error) {
      toast.error(getFriendlyError(error));
    } finally {
      setIsLoading(false);
    }
  };

  const googleLogIngHandler = () => {
    setIsLoading(true);
    googleSignIn()
      .then(() => {
        toast.success("Account ready! Signed in with Google.");
        router.push("/");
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
        toast.success("Account ready! Signed in with GitHub.");
        router.push("/");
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
      {/* Soft Ambient Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-honey-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-royal-100/60 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-5xl animate-fade-up">
        <div className="rounded-[32px] bg-[#FDFBF9] border border-[#EAE2D8] shadow-[0_24px_64px_-16px_rgba(12,23,59,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Form Panel */}
          <div className="lg:col-span-7 p-7 sm:p-10 md:p-12">
            <div className="mb-7">
              <p
                style={{
                  fontFamily: "var(--font-kaushan), var(--font-caveat), cursive",
                }}
                className="text-2xl text-honey-500 mb-1"
              >
                Start your journey
              </p>
              <h2 className="font-display text-3xl font-extrabold text-[#0C173B] tracking-tight">
                Create your StudyHive account
              </h2>
              <div className="h-1 w-14 bg-honey-500 rounded-full mt-3" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Interactive Animated Role Selector Pills */}
              <div>
                <label className="block text-[13px] font-bold text-[#0C173B] mb-2">
                  I am joining as
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {roles.map((r) => {
                    const Icon = r.icon;
                    const active = selectedRole === r.id;
                    return (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelectedRole(r.id)}
                        className={`relative flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-[13px] font-bold transition-all duration-200 ${
                          active
                            ? "bg-gradient-to-b from-[#FFCA3A] to-[#F7A308] text-[#0C173B] shadow-[0_8px_18px_-6px_rgba(247,152,6,0.5)] -translate-y-0.5"
                            : "bg-white border border-[#E2DCD2] text-[#3A4664] hover:border-royal-400"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{r.label}</span>
                        {active && <Check className="w-3.5 h-3.5 stroke-[2.8]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[13px] font-bold text-[#0C173B] mb-1.5"
                  >
                    Full Name
                  </label>
                  <div className="relative group">
                    <User className="w-4 h-4 text-[#7D89A3] group-focus-within:text-royal-600 transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Your full name"
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] placeholder:text-[#8C96AA] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-all"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="photo"
                    className="block text-[13px] font-bold text-[#0C173B] mb-1.5"
                  >
                    Photo URL <span className="text-[#8C96AA] font-normal">(optional)</span>
                  </label>
                  <div className="relative group">
                    <ImageIcon className="w-4 h-4 text-[#7D89A3] group-focus-within:text-royal-600 transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="url"
                      id="photo"
                      name="photo"
                      placeholder="https://example.com/photo.jpg"
                      className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] placeholder:text-[#8C96AA] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-[13px] font-bold text-[#0C173B] mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative group">
                  <Mail className="w-4 h-4 text-[#7D89A3] group-focus-within:text-royal-600 transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your.email@example.com"
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] placeholder:text-[#8C96AA] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-[13px] font-bold text-[#0C173B] mb-1.5"
                >
                  Password
                </label>
                <div className="relative group">
                  <Lock className="w-4 h-4 text-[#7D89A3] group-focus-within:text-royal-600 transition-colors absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    onFocus={() => setPasswordFocused(true)}
                    onBlur={() => setPasswordFocused(false)}
                    placeholder="Create a strong password"
                    className="w-full h-11 pl-10 pr-11 rounded-xl bg-[#F4F0E9]/70 border border-[#DFD8CC] text-sm text-[#0C173B] placeholder:text-[#8C96AA] focus:outline-none focus:ring-2 focus:ring-royal-600 focus:bg-white transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-lg text-[#7D89A3] hover:text-[#0C173B] hover:bg-cream transition-colors"
                  >
                    {showPassword ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <p className="text-[11.5px] text-[#6B7A99] mt-1.5">
                  At least 6 characters with uppercase and lowercase letters.
                </p>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 rounded-full bg-royal-600 hover:bg-royal-700 disabled:opacity-60 text-white text-[15px] font-bold transition-all duration-300 shadow-[0_12px_26px_-8px_rgba(59,123,248,0.5)] hover:-translate-y-0.5 inline-flex items-center justify-center gap-2 mt-2"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating account...
                  </>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-dashed border-[#DFD8CC]" />
                </div>
                <div className="relative flex justify-center text-xs font-semibold">
                  <span className="px-3 bg-[#FDFBF9] text-[#7D89A3]">
                    Or sign up with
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

            <div className="mt-6 text-center">
              <p className="text-sm text-[#475573]">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-royal-600 hover:text-royal-700 font-bold underline underline-offset-4 decoration-royal-400/50 transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </div>

          {/* Right Animated StudyHive Welcome Panel */}
          <div className="lg:col-span-5 relative bg-gradient-to-b from-[#0842B4] via-[#063192] to-[#042370] text-white p-8 sm:p-10 flex flex-col justify-between overflow-hidden">
            <svg
              aria-hidden="true"
              viewBox="0 0 320 420"
              fill="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
            >
              <circle cx="265" cy="75" r="18" stroke="#93C5FD" strokeWidth="1.5" />
              <circle cx="55" cy="145" r="10" stroke="#93C5FD" strokeWidth="1.5" />
              <circle cx="75" cy="360" r="24" stroke="#93C5FD" strokeWidth="1.5" />
            </svg>

            <div className="relative z-10 space-y-3">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-sm text-xs font-semibold text-[#FFE082]">
                <Sparkles className="w-3.5 h-3.5" />
                Join 25,000+ Learners
              </span>
              <h3 className="font-display text-3xl font-extrabold leading-[1.12]">
                A warmer way to{" "}
                <span className="text-[#FFC93C]">learn together.</span>
              </h3>
            </div>

            <div className="relative z-10 mt-10 mb-6 pt-4 flex justify-center">
              <RiveOwlMascot
                variant="auth"
                coverEyes={passwordFocused}
                className="w-40 sm:w-44 h-auto drop-shadow-[0_18px_24px_rgba(2,14,54,0.45)]"
              />
            </div>

            <div className="relative z-10 space-y-3">
              {[
                {
                  title: "Choose Your Role",
                  desc: "Join as a Student, Tutor, or Admin with a tailored dashboard.",
                },
                {
                  title: "Instant Study Workspace",
                  desc: "Unlock live sessions, shared materials, and personal notes.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4"
                >
                  <p className="font-display text-sm font-bold text-[#FFC93C]">
                    {card.title}
                  </p>
                  <p className="text-xs text-[#DCE9FF] mt-1 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
