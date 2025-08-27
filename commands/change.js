const { loadUsers, saveUsers } = require("../utils/dispatcher");
const elements = require("../utils/elements");

function normalizeInput(input) {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

module.exports = {
  name: "change",
  aliases: [],

  run: async (client, msg, args) => {
    let users = loadUsers();
    let u = users[msg.author.id];
    if (!u) return msg.channel.send("❌ Bạn chưa có nhân vật!");

    if (args.length === 0)
      return msg.channel.send(
        "🌌 Hãy chọn hướng tu luyện: Kim, Mộc, Thủy, Hỏa, Thổ"
      );

    const input = normalizeInput(args[0]);
    const mapping = {
      kim: "Kim",
      moc: "Mộc",
      thuy: "Thủy",
      hoa: "Hỏa",
      tho: "Thổ",
    };

    const choice = mapping[input];
    if (!choice || !elements[choice])
      return msg.channel.send(
        "❌ Hệ không hợp lệ. Chọn: Kim, Mộc, Thủy, Hỏa, Thổ."
      );

    u.element = choice;
    users[msg.author.id] = u;
    saveUsers(users);

    msg.channel.send(`✅ Bạn đã chọn hướng tu luyện: **${choice}**`);
  },
};
