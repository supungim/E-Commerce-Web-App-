const Order = require('../models/Order');
const sendEmail = require('../utils/sendEmail');

exports.createOrder = async (req, res) => {
  const { items, totalPrice } = req.body;

  try {
    const order = await Order.create({
      user: req.user.id,
      items,
      totalPrice
    });

    await sendEmail(req.user.email, order);

    res.json(order);
  } catch (err) {
    res.status(500).json(err);
  }
};
