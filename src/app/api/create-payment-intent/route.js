import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(request) {
  try {
    const stripe = new Stripe(
      process.env.PAYMENT_SECRET_KEY || process.env.STRIPE_SECRET_KEY
    );
    const { registrationFee } = await request.json();
    if (!registrationFee || isNaN(registrationFee)) {
      return NextResponse.json(
        { error: "Invalid registration fee." },
        { status: 400 }
      );
    }

    const fee = Math.round(registrationFee * 100);
    const { client_secret } = await stripe.paymentIntents.create({
      amount: fee,
      currency: "usd",
      automatic_payment_methods: {
        enabled: true,
      },
    });

    return NextResponse.json({ clientSecret: client_secret });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create payment intent", details: error.message },
      { status: 500 }
    );
  }
}
