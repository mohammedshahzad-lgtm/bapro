import { NextResponse } from "next/server";
import { validateContactForm, sanitizeString } from "@/lib/validation";
import { promises as fs } from "fs";
import path from "path";

const SUBMISSIONS_DIR = path.join(process.cwd(), "contact-submissions");

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const sanitized = {
      name: sanitizeString(body.name ?? "", 200),
      email: sanitizeString(body.email ?? "", 320),
      company: sanitizeString(body.company ?? "", 200),
      message: sanitizeString(body.message ?? "", 5000),
    };

    const errors = validateContactForm(sanitized);

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { success: false, errors },
        { status: 400 }
      );
    }

    const submission = {
      ...sanitized,
      timestamp: new Date().toISOString(),
    };

    // Persist to file so submissions survive serverless cold starts
    try {
      await fs.mkdir(SUBMISSIONS_DIR, { recursive: true });
      const filename = `${Date.now()}-${sanitized.email.replace(/[^a-zA-Z0-9]/g, "_")}.json`;
      await fs.writeFile(
        path.join(SUBMISSIONS_DIR, filename),
        JSON.stringify(submission, null, 2)
      );
    } catch (fsError) {
      // File persistence failed — log as fallback
      console.error("[Contact] File write failed:", fsError);
    }

    // Also log to stdout for observability
    // TODO: Integrate email service (Resend, SendGrid, etc.)
    console.log("[Contact Submission]", {
      name: sanitized.name,
      email: sanitized.email,
      company: sanitized.company,
      message: sanitized.message.slice(0, 100) + (sanitized.message.length > 100 ? "..." : ""),
      timestamp: submission.timestamp,
    });

    return NextResponse.json(
      { success: true, message: "Message received. We will be in touch shortly." },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }
}
