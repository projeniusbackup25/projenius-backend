const Subscriber = require("../models/Subscriber");
const brevoClient = require("../config/brevo");

const subscribeUser = async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    // 1️⃣ Check MongoDB
    const existing = await Subscriber.findOne({ email });

    if (existing) {
      return res.status(409).json({
        message: "Email already subscribed",
      });
    }

    // 2️⃣ Save to MongoDB
    const subscriber = new Subscriber({ email });
    await subscriber.save();

    // 3️⃣ Add to Brevo list
    await brevoClient.post("/contacts", {
      email,
      listIds: [Number(process.env.BREVO_LIST_ID)],
      updateEnabled: true,
    });

    res.status(200).json({
      message: "Subscribed successfully",
    });
  } catch (error) {
    console.error("SUBSCRIBE ERROR:", error.response?.data || error.message);
    res.status(500).json({
      message: "Subscription failed",
    });
  }
};

module.exports = { subscribeUser };
