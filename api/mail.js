const nodemailer = require("nodemailer");

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON body" });
    }
  }

  const { subject, replyTo, fields } = body || {};
  if (!subject || !replyTo || !fields || typeof fields !== "object") {
    return res.status(400).json({ error: "subject, replyTo and fields are required" });
  }

  const smtpHost = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure = process.env.SMTP_SECURE !== undefined
    ? String(process.env.SMTP_SECURE).trim().toLowerCase() === "true"
    : smtpPort === 465;
  const smtpUser = (process.env.SMTP_USER || "").trim();
  const smtpPass = (process.env.SMTP_PASS || "").replace(/\s+/g, "");
  const smtpTo = (process.env.SMTP_TO || "").trim();

  const missingEnv = [];
  if (!smtpUser) missingEnv.push("SMTP_USER");
  if (!smtpPass) missingEnv.push("SMTP_PASS");
  if (!smtpTo) missingEnv.push("SMTP_TO");
  if (missingEnv.length) {
    return res.status(503).json({
      error: `Email service is not configured. Missing: ${missingEnv.join(", ")}`
    });
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: { user: smtpUser, pass: smtpPass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000
  });

  const rows = Object.entries(fields)
    .map(([label, value]) => `<tr><td style="padding:8px 12px;border:1px solid #ddd;background:#f7f7f7"><strong>${escapeHtml(label)}</strong></td><td style="padding:8px 12px;border:1px solid #ddd">${escapeHtml(value)}</td></tr>`)
    .join("");

  try {
    await transporter.sendMail({
      from: { name: "Kovai Cars", address: smtpUser },
      to: smtpTo,
      replyTo: String(replyTo).trim(),
      subject: String(subject),
      html: `<h2 style="font-family:Arial,sans-serif;color:#111a2e">${escapeHtml(subject)}</h2><table cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${rows}</table>`
    });
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("SMTP send failed:", {
      code: error.code,
      responseCode: error.responseCode,
      command: error.command,
      message: error.message
    });
    const detail = error.code === "EAUTH"
      ? "SMTP authentication failed. Check SMTP_USER and Gmail App Password."
      : error.code === "ENOTFOUND" || error.code === "ECONNECTION" || error.code === "ETIMEDOUT"
        ? "Could not reach SMTP server. Check internet/firewall and SMTP_HOST/SMTP_PORT."
        : "Email could not be sent";
    return res.status(502).json({ error: detail });
  }
};
