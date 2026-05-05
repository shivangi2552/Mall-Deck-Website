import Shop from "../models/Shop.js";

export const generateDynamicResponse = async (message) => {
  const msg = message.toLowerCase();

  let category = null;

  if (msg.includes("food") || msg.includes("eat")) {
    category = "food";
  } else if (msg.includes("shop") || msg.includes("clothes")) {
    category = "shopping";
  } else if (msg.includes("movie") || msg.includes("fun")) {
    category = "entertainment";
  }

  if (!category) {
    return "🤖 Try asking about food, shopping, or entertainment.";
  }

  const shops = await Shop.find({ category });

  if (!shops.length) {
    return "No options available right now.";
  }

  return (
    `✨ ${category.toUpperCase()} OPTIONS:\n` +
    shops
      .map((s) => `• ${s.name} (${s.type}) - ${s.floor}`)
      .join("\n")
  );
};