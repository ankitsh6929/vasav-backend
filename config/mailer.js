import nodemailer from "nodemailer";

export const createTransporter = (user, pass) => {
  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user,
      pass,
    },
  });
};