"use client";

import {
  CardCvcElement,
  CardExpiryElement,
  CardNumberElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { AlertCircle, CreditCard, Lock, ShieldCheck, Wifi } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { OwlCharacterSvg } from "../../components/InteractiveOwlMascot";
import useAuth from "../../hook/useAuth";
import useAxiosSecure from "../../hook/useAxiosSecure";
import "./CheckoutForm.css";

const stripeInputStyle = {
  style: {
    base: {
      fontSize: "15px",
      color: "#0C173B",
      fontFamily: "system-ui, sans-serif",
      "::placeholder": {
        color: "#8C96AA",
      },
    },
    invalid: {
      color: "#DC2626",
    },
  },
};

const CheckoutForm = ({ session, closeModal }) => {
  const { id } = useParams();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [focusedField, setFocusedField] = useState(null); // 'number' | 'expiry' | 'cvc' | null
  const [cardBrand, setCardBrand] = useState("CARD");
  const [numberComplete, setNumberComplete] = useState(false);
  const [expiryComplete, setExpiryComplete] = useState(false);
  const [cvcComplete, setCvcComplete] = useState(false);

  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const [clientSecret, setClientSecret] = useState("");

  const isPrivacyField = focusedField === "cvc" || focusedField === "expiry";
  const isCardFlipped = focusedField === "cvc";

  useEffect(() => {
    getPaymentIntent();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.registrationFee]);

  const getPaymentIntent = async () => {
    const registrationFee = parseFloat(session.registrationFee);
    try {
      const { data } = await axiosSecure.post("/create-payment-intent", {
        registrationFee,
      });
      setClientSecret(data.clientSecret);
    } catch (err) {
      toast.error(err.message || "Failed to initialize payment");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setProcessing(true);
    setError("");

    if (!stripe || !elements) {
      setProcessing(false);
      return;
    }

    const cardNumber = elements.getElement(CardNumberElement);
    if (!cardNumber) {
      setError("Card input not ready. Please refresh and try again.");
      setProcessing(false);
      return;
    }

    const { error: pmError } = await stripe.createPaymentMethod({
      type: "card",
      card: cardNumber,
    });

    if (pmError) {
      setError(pmError.message);
      setProcessing(false);
      return;
    }

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardNumber,
          billing_details: {
            name: user?.displayName || "StudyHive Student",
            email: user?.email || "",
          },
        },
      });

    if (confirmError) {
      setError(confirmError.message);
      setProcessing(false);
      return;
    }

    if (paymentIntent.status === "succeeded") {
      try {
        const bookingData = {
          sessionId: id,
          sessionTitle: session.sessionTitle,
          registrationFee: session.registrationFee,
          bookedAt: new Date().toISOString(),
          name: user?.displayName,
          email: user?.email,
          tutorName: session.name,
          tutorEmail: session.email,
          sessionDescription: session.sessionDescription,
          sessionImage: session.sessionImage,
          registrationStartDate: session.registrationStartDate,
          registrationEndDate: session.registrationEndDate,
          classStartTime: session.classStartTime,
          classEndTime: session.classEndTime,
          sessionDuration: parseFloat(session.sessionDuration),
          status: session.status,
          transactionId: paymentIntent?.id,
        };

        const res = await axios.post(`/api/booked`, bookingData);
        if (res.data.insertedId) {
          await queryClient.invalidateQueries({
            queryKey: ["session", user?.email],
          });
          toast.success(`${session.sessionTitle} booked successfully!`);
          setProcessing(false);
          closeModal();
          setTimeout(() => {
            router.push("/dashboard/viewBooked");
          }, 120);
          return;
        }
      } catch {
        toast.error("Booking failed after payment. Please contact support.");
      } finally {
        setProcessing(false);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Animated Owl Mascot Peeking Over the Visual Credit Card (Covers Eyes on Expiry/CVC!) */}
      <div className="relative pt-12">
        <div className="absolute -top-2 right-4 z-20 flex items-center gap-2 pointer-events-none select-none">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-bold shadow-sm transition-all duration-300 ${
              isPrivacyField
                ? "bg-[#FDF0DC] text-[#B86A00] scale-100"
                : numberComplete
                ? "bg-emerald-50 text-emerald-700"
                : "bg-white border border-[#EAE2D8] text-[#475573]"
            }`}
          >
            {isPrivacyField
              ? "Not peeking! 🙈"
              : numberComplete
              ? "Card ready! ✨"
              : "Safe & encrypted 🔒"}
          </span>
          <OwlCharacterSvg
            coverEyes={isPrivacyField}
            className="w-18 h-20 drop-shadow-[0_8px_14px_rgba(12,23,59,0.22)]"
          />
        </div>

        {/* Interactive 3D-Style Visual Card (Front on Number, Back Strip on CVC) */}
        <div
          className={`relative rounded-[22px] bg-gradient-to-br from-[#0B46BA] via-[#07318F] to-[#041B5B] text-white p-5 overflow-hidden shadow-[0_18px_36px_-10px_rgba(4,27,91,0.55)] transition-all duration-500 ${
            focusedField === "number"
              ? "-translate-y-1.5 scale-[1.02] ring-2 ring-honey-400/80"
              : isCardFlipped
              ? "-translate-y-1 ring-2 ring-[#FFC93C]"
              : ""
          }`}
        >
          {/* Shimmer Sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-card-shimmer"
          />

          {!isCardFlipped ? (
            /* Card Front View */
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-7 rounded-md bg-gradient-to-br from-[#FFE082] via-[#F79806] to-[#C97300] shadow-inner border border-white/25" />
                  <Wifi className="w-4 h-4 text-white/60 rotate-90" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-extrabold tracking-widest uppercase text-[#FFE082]">
                  {cardBrand}
                </span>
              </div>

              <div
                className={`inline-block rounded-lg px-2 py-1 -mx-2 mb-4 transition-colors ${
                  focusedField === "number" ? "bg-white/10 ring-1 ring-white/30" : ""
                }`}
              >
                <p className="font-mono text-base sm:text-lg tracking-[0.22em] text-white/95">
                  {numberComplete ? "•••• •••• •••• 4242" : "•••• •••• •••• ••••"}
                </p>
              </div>

              <div className="flex items-end justify-between text-xs">
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-white/60">
                    Cardholder
                  </p>
                  <p className="font-display text-sm font-bold text-white truncate max-w-[180px]">
                    {user?.displayName || "StudyHive Student"}
                  </p>
                </div>
                <div
                  className={`text-right rounded-lg px-2 py-0.5 transition-colors ${
                    focusedField === "expiry" ? "bg-white/15 ring-1 ring-[#FFC93C]" : ""
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-wider text-white/60">
                    Expires
                  </p>
                  <p className="font-mono text-sm font-bold text-[#FFC93C]">
                    {expiryComplete ? "••/••" : "MM/YY"}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            /* Card Back View (when entering CVC) */
            <div className="relative z-10 py-1 space-y-4">
              <div className="-mx-5 h-9 bg-[#020B2B]" />
              <div className="flex items-center justify-between gap-3">
                <div className="flex-1 h-9 rounded-md bg-white/15 flex items-center px-3 text-[11px] italic text-white/70">
                  Authorized Signature
                </div>
                <div className="w-20 h-9 rounded-md bg-white text-[#0C173B] font-mono text-sm font-extrabold flex items-center justify-center ring-2 ring-[#FFC93C]">
                  {cvcComplete ? "•••" : "CVC"}
                </div>
              </div>
              <p className="text-[11px] text-[#DCE9FF] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#FFC93C]" />
                Your security code is never stored on StudyHive servers.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Split Stripe Card Inputs */}
      <div className="space-y-3.5">
        <div>
          <label className="block text-xs font-bold text-[#0C173B] mb-1.5">
            Card Number
          </label>
          <div
            className={`relative rounded-xl bg-white border px-4 py-3 transition-all ${
              focusedField === "number"
                ? "border-royal-600 ring-2 ring-royal-600/20"
                : "border-[#DFD8CC]"
            }`}
          >
            <CardNumberElement
              options={stripeInputStyle}
              onFocus={() => setFocusedField("number")}
              onBlur={() => setFocusedField(null)}
              onChange={(e) => {
                setNumberComplete(e.complete);
                if (e.brand && e.brand !== "unknown") {
                  setCardBrand(e.brand.toUpperCase());
                } else {
                  setCardBrand("CARD");
                }
                setError(e.error ? e.error.message : "");
              }}
            />
            <CreditCard className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C96AA]" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          <div>
            <label className="block text-xs font-bold text-[#0C173B] mb-1.5">
              Expiry Date
            </label>
            <div
              className={`rounded-xl bg-white border px-4 py-3 transition-all ${
                focusedField === "expiry"
                  ? "border-honey-500 ring-2 ring-honey-400/25"
                  : "border-[#DFD8CC]"
              }`}
            >
              <CardExpiryElement
                options={stripeInputStyle}
                onFocus={() => setFocusedField("expiry")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => {
                  setExpiryComplete(e.complete);
                  setError(e.error ? e.error.message : "");
                }}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0C173B] mb-1.5">
              CVC
            </label>
            <div
              className={`rounded-xl bg-white border px-4 py-3 transition-all ${
                focusedField === "cvc"
                  ? "border-honey-500 ring-2 ring-honey-400/25"
                  : "border-[#DFD8CC]"
              }`}
            >
              <CardCvcElement
                options={stripeInputStyle}
                onFocus={() => setFocusedField("cvc")}
                onBlur={() => setFocusedField(null)}
                onChange={(e) => {
                  setCvcComplete(e.complete);
                  setError(e.error ? e.error.message : "");
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-red-600 text-xs font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={!stripe || processing || !clientSecret}
          className={`flex-1 h-12 rounded-full font-bold text-sm text-white transition-all inline-flex items-center justify-center gap-2 ${
            processing || !stripe || !clientSecret
              ? "bg-[#C7D2E5] cursor-not-allowed"
              : "bg-royal-600 hover:bg-royal-700 shadow-[0_12px_26px_-8px_rgba(59,123,248,0.5)] hover:-translate-y-0.5"
          }`}
        >
          {processing ? (
            <>
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Lock className="w-4 h-4" />
              Pay ${session.registrationFee}
            </>
          )}
        </button>
        <button
          type="button"
          onClick={closeModal}
          className="h-12 px-6 rounded-full font-bold text-sm text-[#475573] bg-cream border border-[#E2DCD2] hover:bg-[#EFE9DF] transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default CheckoutForm;
