import { NextRequest, NextResponse } from "next/server";

const NOTIFY_EMAIL = "work.patkyu@gmail.com";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: NextRequest) {
  let email: string | undefined;

  try {
    const body = await req.json();
    email = body?.email;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error(
      "RESEND_API_KEY is not set. Add it in your hosting provider's environment variables."
    );
    return NextResponse.json(
      { error: "Signup isn't configured yet. Missing RESEND_API_KEY." },
      { status: 500 }
    );
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Leaf It To Me <onboarding@resend.dev>",
        to: [NOTIFY_EMAIL],
        subject: "New Leaf It To Me waitlist signup",
        html: `
          <p>New signup for the Leaf It To Me waitlist:</p>
          <p><strong>${email}</strong></p>
          <p style="color:#888;font-size:12px;">Sent automatically from the landing page.</p>
        `,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Resend error:", errText);
      return NextResponse.json(
        { error: "Couldn't send notification email." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Signup route error:", err);
    return NextResponse.json({ error: "Something went wrong." }, { status: 500 });
  }
}
