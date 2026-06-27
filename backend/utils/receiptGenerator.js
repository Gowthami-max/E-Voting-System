const { v4: uuidv4 } = require("uuid");
const crypto = require("crypto");

const generateReceipt = () => {
  const rawId = uuidv4();

  const hashedReceipt = crypto
    .createHash("sha256")
    .update(rawId)
    .digest("hex");

  return hashedReceipt;
};

module.exports = generateReceipt;
