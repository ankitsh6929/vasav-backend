// import { transporter } from "../config/mailer.js";

// export const sendContactMail = async (req, res) => {
//   try {
//     const { name, email, phone, city, message } = req.body;

//     // 🔥 basic validation
//     if (!name || !email || !phone) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields",
//       });
//     }

//     const mailOptions = {
//       from: process.env.EMAIL_USER,   // ✅ MUST be your Gmail
//       to: process.env.EMAIL_USER,     // ✅ where you receive enquiry
//       replyTo: email,                 // ✅ user email (so you can reply)

//       subject: "🚛 New Truck Enquiry",

//       html: `
//         <h2>New Enquiry Received</h2>
//         <p><b>Name:</b> ${name}</p>
//         <p><b>Email:</b> ${email}</p>
//         <p><b>Phone:</b> ${phone}</p>
//         <p><b>City:</b> ${city}</p>
//         <p><b>Message:</b> ${message}</p>
//       `,
//     };

//     const info = await transporter.sendMail(mailOptions);

//     console.log("✅ Email sent:", info.response);

//     res.status(200).json({
//       success: true,
//       message: "Email Sent Successfully",
//     });

//   } catch (error) {
//     console.error("❌ Email Error:", error);

//     res.status(500).json({
//       success: false,
//       message: "Error sending email",
//       error: error.message, // helpful for debugging
//     });
//   }
// };



import { createTransporter } from "../config/mailer.js";

export const sendContactMail = async (req, res) => {
  try {
    const { name, email, phone, city, message } = req.body;

    const transporter = createTransporter(
      process.env.EMAIL_USER,
      process.env.EMAIL_PASS
    );

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      replyTo: email,
      subject: "🚛 New Truck Enquiry",
      html: `
        <h2>New Enquiry</h2>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>City:</b> ${city}</p>
        <p><b>Message:</b> ${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true });

  } catch (error) {
    console.error("❌ ERROR:", error);
    res.status(500).json({ success: false });
  }
};