import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const RESEND_API_KEY = process.env.RESEND_API_KEY;

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function saveLeadBackup(leadRecord) {
  const line = JSON.stringify(leadRecord) + "\n";

  // 1. Optional remote webhook backup (e.g. Google Sheets / CRM / Zapier)
  if (process.env.LEADS_WEBHOOK_URL) {
    try {
      await fetch(process.env.LEADS_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leadRecord),
      });
    } catch (webhookErr) {
      console.error("Lead webhook backup error:", webhookErr);
    }
  }

  // 2. Local persistent JSONL backup (workspace data dir, with /tmp fallback)
  const candidates = [
    process.env.LEADS_BACKUP_FILE,
    path.join(process.cwd(), "data", "leads-backup.jsonl"),
    path.join("/tmp", "bac-leads-backup.jsonl"),
  ].filter(Boolean);

  for (const targetPath of candidates) {
    try {
      await fs.mkdir(path.dirname(targetPath), { recursive: true });
      await fs.appendFile(targetPath, line, "utf8");
      return targetPath;
    } catch {
      // Try next writable location
    }
  }
  return null;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      fullName,
      phone,
      email,
      companyName,
      service,
      message,
      pageSource,
      gclid,
      _hp,
      _ts,
    } = body;

    // Puzzle-free spam checks: honeypot and impossibly fast bot submit (< 800ms)
    if (_hp && String(_hp).trim().length > 0) {
      return NextResponse.json({
        success: true,
        leadId: "filtered",
        message: "Enquiry received.",
      });
    }

    if (_ts && Number.isFinite(Number(_ts)) && Date.now() - Number(_ts) < 800) {
      return NextResponse.json(
        { error: "Please take a moment to complete the form and try again." },
        { status: 400 }
      );
    }

    if (
      !fullName?.trim() ||
      !phone?.trim() ||
      !email?.trim() ||
      !companyName?.trim() ||
      !service?.trim()
    ) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const leadId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const cleanPhone = phone.replace(/[^0-9]/g, "");
    if (cleanPhone.length < 7) {
      return NextResponse.json(
        { error: "Please enter a valid mobile number." },
        { status: 400 }
      );
    }
    const rawReceivers = (
      process.env.CONTACT_RECEIVER_EMAIL || "info@bookeraccounting.com"
    )
      .replace(/["']/g, "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const toEmails =
      rawReceivers.length > 0 ? rawReceivers : ["info@bookeraccounting.com"];
    const senderEmail =
      (
        process.env.RESEND_FROM_EMAIL ||
        "Booker Accounting Leads <leads@send.bookeraccounting.com>"
      )
        .replace(/^["']|["']$/g, "")
        .trim();

    const leadRecord = {
      leadId,
      receivedAt: new Date().toISOString(),
      fullName: fullName.trim(),
      companyName: companyName.trim(),
      service: service.trim(),
      phone: phone.trim(),
      email: email.trim(),
      message: message?.trim() || "",
      pageSource: pageSource || "/contact",
      gclid: gclid?.trim() || "",
    };

    // Always save a durable backup copy first so no lead is lost if email fails
    await saveLeadBackup(leadRecord);

    if (!RESEND_API_KEY) {
      console.error("RESEND_API_KEY is missing; lead saved to backup only:", leadId);
      return NextResponse.json(
        {
          error:
            "Email delivery is temporarily unavailable. Your details have been saved, or you can message us directly on WhatsApp.",
        },
        { status: 500 }
      );
    }

    const safeName = escapeHtml(leadRecord.fullName);
    const safeCompany = escapeHtml(leadRecord.companyName);
    const safeService = escapeHtml(leadRecord.service);
    const safePhone = escapeHtml(leadRecord.phone);
    const safeEmail = escapeHtml(leadRecord.email);
    const safeMessage = escapeHtml(
      leadRecord.message || "No additional message provided."
    );
    const safeSource = escapeHtml(leadRecord.pageSource);
    const safeGclid = escapeHtml(leadRecord.gclid || "Direct / None");

    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f3f6f7; margin: 0; padding: 20px; color: #1e293b; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
            .header { background-color: #0E2F36; color: #ffffff; padding: 28px; text-align: center; }
            .header h1 { margin: 0 0 6px 0; font-size: 22px; font-weight: 700; color: #ffffff; }
            .header p { margin: 0; font-size: 14px; color: #5CB9CA; font-weight: 500; }
            .content { padding: 28px; }
            .lead-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 18px; margin-bottom: 20px; }
            .footer { background: #f8fafc; padding: 18px 28px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #e2e8f0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Free Assessment Enquiry</h1>
              <p>Service: ${safeService}</p>
            </div>
            <div class="content">
              <div class="lead-box">
                <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 14px;">
                  <tr>
                    <td style="color: #64748b; font-weight: 600; width: 35%;">FULL NAME</td>
                    <td style="color: #0f172a; font-weight: 700;">${safeName}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-weight: 600;">COMPANY</td>
                    <td style="color: #0f172a; font-weight: 700;">${safeCompany}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-weight: 600;">SERVICE</td>
                    <td style="color: #185561; font-weight: 700;">${safeService}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-weight: 600;">MOBILE</td>
                    <td style="color: #0f172a; font-weight: 700;">${safePhone}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-weight: 600;">WORK EMAIL</td>
                    <td style="color: #0f172a; font-weight: 700;">${safeEmail}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-weight: 600; vertical-align: top;">MESSAGE</td>
                    <td style="color: #334155;">${safeMessage}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-weight: 600;">PAGE SOURCE</td>
                    <td style="color: #64748b;">${safeSource}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-weight: 600;">GCLID</td>
                    <td style="color: #64748b;">${safeGclid}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-weight: 600;">TIME</td>
                    <td style="color: #64748b;">${new Date().toLocaleString("en-US", { timeZone: "Asia/Dubai" })} (UAE Time)</td>
                  </tr>
                </table>
              </div>
              <div style="text-align: center;">
                <a href="tel:${safePhone}" style="display: inline-block; background-color: #185561; color: #ffffff; padding: 10px 18px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px; margin-right: 8px;">Call Lead</a>
                <a href="https://wa.me/${cleanPhone}" style="display: inline-block; background-color: #1F8F4E; color: #ffffff; padding: 10px 18px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px;">WhatsApp Lead</a>
              </div>
            </div>
            <div class="footer">
              <p>Lead ID: ${escapeHtml(leadId)} · bookeraccounting.com${safeSource}</p>
              <p>&copy; ${new Date().getFullYear()} Booker Accounting &amp; Consulting.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: senderEmail,
        to: toEmails,
        reply_to: leadRecord.email,
        subject: `[Free Assessment] ${leadRecord.fullName} — ${leadRecord.service}`,
        html: htmlContent,
      }),
    });

    const data = await resendRes.json().catch(() => ({}));

    if (!resendRes.ok) {
      console.error("Resend contact error:", data, "Lead ID saved:", leadId);
      return NextResponse.json(
        {
          error:
            data?.message ||
            "Could not send confirmation email right now. Please try again or reach us on WhatsApp.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      leadId,
      id: data?.id,
      message: "Your assessment request has been sent successfully.",
    });
  } catch (err) {
    console.error("Contact API Error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again or contact us on WhatsApp." },
      { status: 500 }
    );
  }
}
