const { earnDaily } = require("../utils/currency");

module.exports = {
  name: "daily",
  aliases: ["d"],

  run: async (client, msg) => {
    const res = earnDaily(msg.author.id);
    if (!res.success) return msg.channel.send(res.msg);

    msg.channel.send(
      `🎁 Bạn đã nhận **${res.reward}💎 Linh Thạch** hôm nay!\n` +
        `🌌 Cảnh giới: ${res.realm}\n` +
        `🔥 Chuỗi Daily: ${res.streak} ngày\n` +
        `💰 Tổng Linh Thạch: **${res.total}💎**`
    );
  },
};
