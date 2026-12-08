"use client";

import { CardElement, useElements, useStripe } from "@stripe/react-stripe-js";
import axios from "axios";
import { AlertCircle, CreditCard, Lock, Wifi } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useAuth from "../../hook/useAuth";
import useAxiosSecure from "../../hook/useAxiosSecure";
import "./CheckoutForm.css";

const CheckoutForm = ({ session, closeModal }) => {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);
  const [cardFocused, setCardFocused] = useState(false);
  const [cardBrand, setCardBrand] = useState("CARD");
  const stripe = useStripe();
  const elements = useElements();
  const axiosSecure = useAxiosSecure();
  const [clientSecret, setClientSecret] = useState("");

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

    const card = elements.getElement(CardElement);
    if (card == null) {
      setError("Payment element not found. Please refresh the page.");
      setProcessing(false);
      return;
    }

    const { error: pmError } = await stripe.createPaymentMethod({
      type: "card",
      card,
    });

    if (pmError) {
      setError(pmError.message);
      setProcessing(false);
      return;
    }

    const { paymentIntent, error: confirmError } =
      await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card,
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
          toast.success(`${session.sessionTitle} booked successfully!`);
          router.push("/dashboard/viewBooked");
        }
      } catch {
        toast.error("Booking failed after payment. Please contact support.");
      } finally {
        setProcessing(false);
        closeModal();
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Interactive Animated StudyHive Visual Credit Card */}
      <div
        className={`relative rounded-[22px] bg-gradient-to-br from-[#0B46BA] via-[#07318F] to-[#041B5B] text-white p-5 overflow-hidden shadow-[0_18px_36px_-10px_rgba(4,27,91,0.55)] transition-all duration-300 ${
          cardFocused ? "scale-[1.02] ring-2 ring-honey-400/70" : ""
        }`}
      >
        {/* Shimmer Sweep */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/15 to-transparent animate-card-shimmer"
        />

        {/* Top Row: Chip + Brand */}
        <div className="relative z-10 flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-7 rounded-md bg-gradient-to-br from-[#FFE082] via-[#F79806] to-[#C97300] shadow-inner border border-white/25" />
            <Wifi className="w-4 h-4 text-white/60 rotate-90" />
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-extrabold tracking-widest uppercase text-[#FFE082]">
            {cardBrand}
          </span>
        </div>

        {/* Masked Card Number Visual */}
        <p className="relative z-10 font-mono text-base sm:text-lg tracking-[0.22em] text-white/95 mb-5">
          •••• •••• •••• {cardFocused ? "4242" : "••••"}
        </p>

        {/* Bottom Row: Cardholder & StudyHive Pass */}
        <div className="relative z-10 flex items-end justify-between text-xs">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-white/60">
              Cardholder
            </p>
            <p className="font-display text-sm font-bold text-white truncate max-w-[190px]">
              {user?.displayName || "StudyHive Student"}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider text-white/60">
              Amount
            </p>
            <p className="font-display text-sm font-extrabold text-[#FFC93C]">
              ${session.registrationFee} USD
            </p>
          </div>
        </div>
      </div>

      {/* Stripe CardElement Input */}
      <div>
        <label className="block text-[13px] font-bold text-[#0C173B] mb-2">
          Card Details
        </label>
        <div
          className={`relative rounded-xl bg-white border px-4 py-3.5 transition-all ${
            cardFocused
              ? "border-royal-600 ring-2 ring-royal-600/20"
              : "border-[#DFD8CC]"
          }`}
        >
          <CardElement
            onFocus={() => setCardFocused(true)}
            onBlur={() => setCardFocused(false)}
            onChange={(e) => {
              if (e.brand && e.brand !== "unknown") {
                setCardBrand(e.brand.toUpperCase());
              } else {
                setCardBrand("CARD");
              }
              if (e.error) setError(e.error.message);
              else setError("");
            }}
            options={{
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
                  iconColor: "#DC2626",
                },
              },
            }}
          />
          <CreditCard className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8C96AA]" />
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
