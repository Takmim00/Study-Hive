"use client";

/* eslint-disable react/prop-types */
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
  TransitionChild,
} from "@headlessui/react";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { Clock, ShieldCheck, Sparkles, User2, X } from "lucide-react";
import { Fragment } from "react";
import CheckoutForm from "../page/payment/CheckoutForm";

const stripeKey =
  process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY ||
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ||
  "";
const stripePromise = stripeKey ? loadStripe(stripeKey) : null;

const PurchaseModal = ({ closeModal, isOpen, session, handlePayment }) => {
  if (!session) {
    return null;
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={closeModal}>
        <TransitionChild
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-[#041046]/70 backdrop-blur-sm" />
        </TransitionChild>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <TransitionChild
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 translate-y-4 scale-95"
              enterTo="opacity-100 translate-y-0 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 translate-y-0 scale-100"
              leaveTo="opacity-0 translate-y-4 scale-95"
            >
              <DialogPanel className="w-full max-w-lg transform overflow-hidden rounded-[32px] bg-[#FDFBF9] border border-[#EAE2D8] p-6 sm:p-8 shadow-[0_28px_70px_-16px_rgba(4,16,70,0.45)] transition-all">
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDF0DC] text-[#B86A00] text-xs font-bold mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      Secure Stripe Checkout
                    </span>
                    <DialogTitle
                      as="h3"
                      className="font-display text-2xl font-extrabold text-[#0C173B] tracking-tight"
                    >
                      Complete Your Booking
                    </DialogTitle>
                  </div>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close payment modal"
                    className="p-2 rounded-full bg-white border border-[#EAE2D8] text-[#6B7A99] hover:text-[#0C173B] hover:border-royal-400 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Session Summary Card */}
                <div className="rounded-2xl bg-icebg border border-[#DCE8FA] p-4 sm:p-5 mb-6 space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-base font-extrabold text-[#0C173B] line-clamp-1">
                      {session.sessionTitle}
                    </h4>
                    <span className="font-display text-lg font-extrabold text-royal-600 shrink-0">
                      ${session.registrationFee}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-[#475573]">
                    <span className="inline-flex items-center gap-1.5">
                      <User2 className="w-3.5 h-3.5 text-royal-500" />
                      {session.name}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-honey-500" />
                      {session.sessionDuration} hours
                    </span>
                  </div>
                </div>

                {/* Payment Form with Animated Visual Card */}
                {stripePromise ? (
                  <Elements stripe={stripePromise}>
                    <CheckoutForm
                      closeModal={closeModal}
                      session={session}
                      handlePayment={handlePayment}
                    />
                  </Elements>
                ) : (
                  <p className="text-sm text-red-600 text-center py-4">
                    Stripe publishable key is not configured.
                  </p>
                )}

                {/* Security Footer */}
                <div className="mt-5 pt-4 border-t border-dashed border-[#E2DCD2] flex items-center justify-center gap-2 text-xs font-semibold text-[#6B7A99]">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>256-bit encrypted · Powered by Stripe</span>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default PurchaseModal;
