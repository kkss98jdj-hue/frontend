const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL!;

// ======================
// SEND OTP
// ======================
export async function sendOTP(phone: string) {
  const res = await fetch(`${API_BASE}/auth/signin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ phone }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "Failed to send OTP");
  }

  return res.json();
}

// ======================
// VERIFY OTP
// ======================
export async function verifyOTP(phone: string, otp: string) {
  const res = await fetch(`${API_BASE}/auth/verify-otp`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ phone, otp }),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.detail || "OTP verification failed");
  }

  return res.json(); // { message, access_token }
}
