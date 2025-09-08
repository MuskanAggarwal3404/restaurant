import Razorpay from 'razorpay';

const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

export const createRazorpayOrder = async (amount) => {
  return await instance.orders.create({
    amount: amount * 100,
    currency: "INR",
    receipt: `order_rcptid_${Math.floor(Math.random() * 10000)}`
  });
};