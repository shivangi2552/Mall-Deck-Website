import { mallData } from "../data/mallData.js";

export const generateDynamicResponse = (message) => {
  const msg = message.toLowerCase();

  if (msg.includes("food") || msg.includes("eat") || msg.includes("restaurant")) {
    return formatResponse("🍔 Food Options", mallData.food);
  }

  if (msg.includes("shop") || msg.includes("clothes") || msg.includes("buy")) {
    return formatResponse("🛍️ Shopping Stores", mallData.shopping);
  }

  if (msg.includes("fun") || msg.includes("movie") || msg.includes("game")) {
    return formatResponse("🎯 Entertainment", mallData.entertainment);
  }

  return "🤖 Try asking about food, shopping, or entertainment!";
};

const formatResponse = (title, items) => {
  return (
    title +
    ":\n" +
    items
      .map((item) => `• ${item.name} (${item.type}) - ${item.floor}`)
      .join("\n")
  );
};