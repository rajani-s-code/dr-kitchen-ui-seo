import express from "express";
import path from "path";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import { createServer as createViteServer } from "vite";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON
  app.use(express.json());

  // API Route: Send Contact Form via SMTP or simulated console fallback
  app.post("/api/contact", async (req, res) => {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpTo = process.env.SMTP_TO || "care@drkitchen.com";

    const isConfigured = !!(smtpHost && smtpUser && smtpPass);

    console.log(`[Contact Form Submited]`, { name, email, subject, message });

    if (isConfigured) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: parseInt(smtpPort || "587"),
          secure: smtpPort === "465", // true for 465, false for others
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const mailOptions = {
          from: `"${name}" <${smtpUser}>`, // send from authentic SMTP user to avoid spoofing filters
          to: smtpTo,
          replyTo: email,
          subject: `[Dr. Kitchen Contact] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
          html: `
            <div style="font-family: sans-serif; padding: 20px; color: #333;">
              <h2 style="color: #047857; border-bottom: 2px solid #047857; padding-bottom: 10px; margin-top: 0;">New Contact Form Submission - Dr. Kitchen</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
              <p><strong>Subject:</strong> ${subject}</p>
              <div style="margin-top: 20px; padding: 15px; background: #f0fdf4; border-left: 4px solid #047857; border-radius: 4px;">
                <p style="margin: 0; white-space: pre-wrap; font-size: 14px; line-height: 1.6;">${message}</p>
              </div>
              <footer style="margin-top: 30px; font-size: 11px; color: #666; border-top: 1px solid #eee; padding-top: 10px;">
                This email was sent from the contact form on Dr. Kitchen's applet.
              </footer>
            </div>
          `,
        };

        const info = await transporter.sendMail(mailOptions);
        console.log("Email successfully sent via SMTP:", info.messageId);

        return res.json({
          success: true,
          message: "Your message has been sent successfully via SMTP!",
          mode: "smtp",
          messageId: info.messageId,
        });
      } catch (error: any) {
        console.error("Error sending email via SMTP:", error);
        return res.status(500).json({
          error: "Failed to send email via SMTP server.",
          details: error.message,
        });
      }
    } else {
      // SMTP not fully configured - simulate the success beautifully
      console.log("\n--- SIMULATED SMTP EMAIL SENDING ---");
      console.log(`From: "${name}" <${email}>`);
      console.log(`To: ${smtpTo}`);
      console.log(`Subject: [Dr. Kitchen Contact] ${subject}`);
      console.log(`Body:\n${message}`);
      console.log("------------------------------------\n");

      return res.json({
        success: true,
        message: "Your message was received! (SMTP Simulation Mode: To enable real email delivery, configure SMTP_HOST, SMTP_USER, and SMTP_PASS environment variables in your secrets panel).",
        mode: "simulation",
        data: { name, email, subject, message },
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
});
