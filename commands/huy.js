const { getDuel, endDuel } = require("../utils/duel");

module.exports = {
  name: "huy",
  aliases: ["x"],

  run: async (client, msg) => {
    const state = getDuel(msg.author.id);
    if (!state) return msg.channel.send("❌ Bạn không ở trong trận đấu nào.");

    endDuel(state.id);
    msg.channel.send("🛑 Trận đấu đã bị hủy.");
  },
};
