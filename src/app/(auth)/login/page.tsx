"use client";

import { useState } from "react";
import { sendOTP, verifyOTP } from "@/lib/api/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSendOTP() {
    try {
      setLoading(true);
      setError(null);

      await sendOTP(phone);
      setStep("otp");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOTP() {
    try {
      setLoading(true);
      setError(null);

      const res = await verifyOTP(phone, otp);

      console.log("JWT RECEIVED:", res.access_token);
      // ⚠️ DO NOT STORE TOKEN HERE
      // Next step: send token to server to set cookie
      await fetch("/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            access_token: res.access_token,
        }),
        });



      router.push("/admin");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm border rounded-lg p-6">
        <h1 className="text-2xl font-bold text-center">
          Login
        </h1>

        {error && (
          <p className="mt-4 text-sm text-red-600 text-center">
            {error}
          </p>
        )}

        {step === "phone" && (
          <div className="mt-6 space-y-4">
            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />

            <button
              onClick={handleSendOTP}
              disabled={loading}
              className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </div>
        )}

        {step === "otp" && (
          <div className="mt-6 space-y-4">
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />

            <button
              onClick={handleVerifyOTP}
              disabled={loading}
              className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
