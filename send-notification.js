const admin = require("firebase-admin");

if (!admin.apps.length) {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) {
    throw new Error("Missing FIREBASE_SERVICE_ACCOUNT environment variable");
  }
  const serviceAccount = JSON.parse(raw);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const { fcmToken, tokens, title, body, data } = req.body || {};
    if (!title || (!fcmToken && (!Array.isArray(tokens) || !tokens.length))) {
      return res.status(400).json({ error: "title and fcmToken (or tokens[]) required" });
    }

    if (Array.isArray(tokens) && tokens.length > 0) {
      const uniqueTokens = [...new Set(tokens.filter(Boolean))];
      const response = await admin.messaging().sendEachForMulticast({
        tokens: uniqueTokens,
        notification: { title, body: body || "" },
        data: data || {}
      });
      return res.status(200).json({
        success: true,
        successCount: response.successCount,
        failureCount: response.failureCount
      });
    }

    const response = await admin.messaging().send({
      token: fcmToken,
      notification: { title, body: body || "" },
      data: data || {}
    });
    return res.status(200).json({ success: true, messageId: response });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
