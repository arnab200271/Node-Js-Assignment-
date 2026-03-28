const transpoter = require("../config/emailconfig");

const sendEmail = async (email, temppassword) => {
  await transpoter.sendMail({
    from: process.env.EMAIL_FROM,
    to:email,
    subject: "Log in credential",
    text: "",
    html: `<h3>Your account has been created</h3>
      <p>Email: ${email}</p>
      <p>Password: ${temppassword}</p>
      <p>Please login and change your password.</p>`,
  });
};
module.exports = sendEmail;
