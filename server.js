
require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve website files from public
app.use(express.static(path.join(__dirname, "public")));

// Brevo SMTP transporter
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false, // TLS upgrade on port 587
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

// Contact form endpoint
app.post("/api/contact", async (req, res) => {
    console.log("Contact form request received:", req.body);
    try {
        const { name, email, phone, service, message } = req.body;

        // Validate required fields
        if (!name || !email || !service || !message) {
            return res.status(400).json({
                success: false,
                message: "Please fill in all required fields."
            });
        }

        const mailOptions = {
            from: `"VersaTech Website" <${process.env.EMAIL_FROM}>`,
            to: process.env.EMAIL_TO,
            replyTo: email,
            subject: `New VersaTech enquiry: ${service}`,
            text: `
New enquiry received through the VersaTech website.

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Service: ${service}

Message:
${message}
            `
        };

        await transporter.sendMail(mailOptions);

        res.json({
            success: true,
            message: "Your enquiry has been submitted successfully."
        });

    } catch (error) {
        console.error("Contact form error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to send your enquiry right now. Please try again later."
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`VersaTech server running at http://localhost:${PORT}`);
});
