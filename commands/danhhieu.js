const danhHieu = require("../utils/danhHieu");
const { loadUsers, saveUsers } = require("../utils/dispatcher");

module.exports = {
  name: "danhhieu",
  aliases: ["dh"],

  run: async (client, msg, args) => {
    let users = loadUsers();
    let u = users[msg.author.id];
    if (!u) return msg.channel.send("❌ Bạn chưa có nhân vật!");

    if (args.length === 0) {
      return msg.channel.send(
        "📜 Danh sách danh hiệu có thể chọn:\n" +
          danhHieu.map((d, i) => `${i + 1}. ${d}`).join("\n") +
          `\n\n👉 Dùng \`-danhhieu <số>\` để chọn.`
      );
    }

    const index = parseInt(args[0]);
    if (isNaN(index) || index < 1 || index > danhHieu.length) {
      return msg.channel.send("❌ Số không hợp lệ.");
    }

    u.title = danhHieu[index - 1];
    users[msg.author.id] = u;
    saveUsers(users);

    msg.channel.send(`🏅 Bạn đã chọn danh hiệu: **${u.title}**`);
  },
};
