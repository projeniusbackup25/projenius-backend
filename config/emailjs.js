const emailjs = require("@emailjs/nodejs");

const sendConfirmationEmail = async (email) => {
  return emailjs.send(
    process.env.EMAILJS_SERVICE_ID,
    process.env.EMAILJS_TEMPLATE_ID,
    {
      user_email: email,
    },
    {
      publicKey: process.env.EMAILJS_PUBLIC_KEY,
      privateKey: process.env.EMAILJS_PRIVATE_KEY,
    }
  );
};

module.exports = { sendConfirmationEmail };
