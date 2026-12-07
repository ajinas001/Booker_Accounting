import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, phone, email, companyName, service, message } = body;

    if (!fullName?.trim() || !phone?.trim() || !email?.trim() || !service?.trim()) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const cleanPhone = phone.replace(/[^0-9]/g, "");
    const receiverEmail =
      process.env.CONTACT_RECEIVER_EMAIL || "md@bookeraccounting.com";
    const senderEmail =
      process.env.RESEND_FROM_EMAIL ||
      "Booker Accounting Leads <leads@send.bookeraccounting.com>";

    const safeName = escapeHtml(fullName.trim());
    const safeCompany = escapeHtml(companyName?.trim() || "Not provided");
    const safeService = escapeHtml(service.trim());
    const safePhone = escapeHtml(phone.trim());
    const safeEmail = escapeHtml(email.trim());
    const safeMessage = escapeHtml(message?.trim() || "No additional message provided.");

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
              <h1>New Free Assessment Request</h1>
              <p>Submitted via Website Contact Form</p>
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
                    <td style="color: #64748b; font-weight: 600;">PHONE</td>
                    <td style="color: #0f172a; font-weight: 700;">${safePhone}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-weight: 600;">EMAIL</td>
                    <td style="color: #0f172a; font-weight: 700;">${safeEmail}</td>
                  </tr>
                  <tr>
                    <td style="color: #64748b; font-weight: 600; vertical-align: top;">MESSAGE</td>
                    <td style="color: #334155;">${safeMessage}</td>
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
              <p>Received from bookeraccounting.com/contact</p>
              <p>&copy; ${new Date().getFullYear()} Booker Accounting &amp; Consulting L.L.C.</p>
            </div>
          </div>
        </body>
      </html>
    `;

    const { data, error } = await resend.emails.send({
      from: senderEmail,
      to: [receiverEmail],
      replyTo: email.trim(),
      subject: `[Website Contact] ${fullName.trim()} - ${service.trim()}`,
      html: htmlContent,
    });

    if (error) {
      console.error("Resend contact error:", error);
      return NextResponse.json(
        { error: error.message || "Failed to send message." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      id: data?.id,
      message: "Your assessment request has been sent successfully.",
    });
  } catch (err) {
    console.error("Contact API Error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
