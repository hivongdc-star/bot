const { addXp } = require("../utils/xp");

const quotes = [
  "❄️ Ngươi quá yếu, đừng làm ta mất thời gian.",
  "🌙 Đỉnh cao không dành cho kẻ tầm thường.",
  "🔥 Ngọn lửa chí khí của ngươi chỉ là trò cười.",
  "🌌 Ta chẳng buồn nhìn kẻ thấp kém như ngươi.",
  "💀 Đường tu tiên vốn dĩ đầy máu và lệ.",
  "⚡ Ngươi nghĩ có thể vượt qua ta?",
  "🌊 Một con sóng nhỏ, sao có thể lay động biển cả.",
  "🌸 Tu hành ngàn năm, ngươi mới chỉ là hạt bụi.",
  "🪐 Ta cao cao tại thượng, ngươi chỉ là phàm nhân.",
  "☠️ Dám gọi ta, ngươi thật to gan!",
];

const cooldown = new Map();

module.exports = {
  name: "tieunhu",
  aliases: ["tn"],

  run: async (client, msg) => {
    const now = Date.now();
    const lastUsed = cooldown.get(msg.author.id) || 0;

    if (now - lastUsed < 5 * 60 * 1000) {
      return msg.channel.send(
        "⏳ Bạn chỉ có thể gọi Tiểu Nhu mỗi 5 phút một lần."
      );
    }

    cooldown.set(msg.author.id, now);
    const reply = quotes[Math.floor(Math.random() * quotes.length)];

    addXp(msg.author.id, 10);
    msg.channel.send(
      `👧 **Tiểu Nhu**: ${reply}\n✨ Bạn nhận được một ít kinh nghiệm!`
    );
  },
};
