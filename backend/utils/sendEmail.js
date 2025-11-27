const nodemailer = require('nodemailer');

const sendEmail = async (to, order) => {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
  });

  let itemsText = order.items.map(i => `${i.product} x ${i.quantity} (Size: ${i.size})`).join("\n");

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to,
    subject: "Order Confirmation",
    text: `Thank you for your order!\n\nOrder ID: ${order._id}\nOrder Date: ${order.orderDate}\nItems:\n${itemsText}\nTotal: $${order.totalPrice}`
  });
};

module.exports = sendEmail;
