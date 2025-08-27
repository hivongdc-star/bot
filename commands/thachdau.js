const { startDuel } = require("../utils/duel");

module.exports = {
  name: "thachdau",
  aliases: ["td"],

  run: async (client, msg, args) => {
    const target = msg.mentions.users.first();
    if (!target) return msg.channel.send("❌ Bạn phải tag người để thách đấu.");
    if (target.id === msg.author.id)
      return msg.channel.send("❌ Không thể tự thách đấu.");

    startDuel(msg.author.id, target.id);
    msg.channel.send(
      `⚔️ ${msg.author.username} đã thách đấu ${target.username}!\n👉 Người bị thách đấu dùng \`-acp\` để chấp nhận.`
    );
  },
};
