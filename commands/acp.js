const { getDuel } = require("../utils/duel");
const { sendDuelMenu } = require("../utils/duelMenu");

module.exports = {
  name: "acp",
  aliases: ["a"],

  run: async (client, msg) => {
    const state = getDuel(msg.author.id);
    if (!state) return msg.channel.send("❌ Bạn không có lời thách đấu nào.");

    const opponentId = Object.keys(state.players).find(
      (id) => id !== msg.author.id
    );

    // bắt đầu trận đấu → gửi menu cho người có lượt đầu tiên
    await sendDuelMenu(client, state, state.turn, opponentId);

    msg.channel.send(
      `✅ Trận đấu giữa <@${
        state.players[state.turn].id
      }> và <@${opponentId}> đã bắt đầu!`
    );
  },
};
