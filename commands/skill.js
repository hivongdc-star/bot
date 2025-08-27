const { SKILLS } = require("../utils/skills");
const { duels, endDuel } = require("../utils/duel");

module.exports.run = async (client, msg, args, { loadUsers, saveUsers }) => {
  let users = loadUsers();
  let u = users[msg.author.id];
  if (!u) return msg.channel.send("❌ Bạn chưa có nhân vật!");

  // check duel
  let duelId = Object.values(duels).find(
    (d) => d.p1.id === msg.author.id || d.p2.id === msg.author.id
  );
  if (!duelId) return msg.channel.send("❌ Bạn không trong trận đấu!");
  let duel = duels[duelId];
  let opponent = duel.p1.id === msg.author.id ? duel.p2 : duel.p1;
  let attacker = u;
  let defender = users[opponent.id];

  if (duel.turn !== msg.author.id)
    return msg.channel.send("⚠️ Không phải lượt của bạn!");

  // chọn skill
  if (args.length === 0)
    return msg.channel.send("📜 Dùng: `-skill <basic|1|2|3|ult>`");
  let choice = args[0].toLowerCase();
  let skills = SKILLS[u.element];
  let result;

  if (choice === "basic") result = skills.basic.use(attacker, defender);
  else if (["1", "2", "3"].includes(choice))
    result = skills.mana[parseInt(choice) - 1].use(attacker, defender);
  else if (["ult", "ultimate", "rage"].includes(choice))
    result = skills.rage.use(attacker, defender);

  saveUsers(users);

  msg.channel.send(result);

  // check win
  if (defender.stats.hp <= 0) {
    msg.channel.send(`🏆 ${attacker.name} đã đánh bại ${defender.name}!`);
    endDuel(duelId, users);
    saveUsers(users);
    return;
  }

  // đổi lượt
  duel.turn = opponent.id;
  opponent.send(`👉 Đến lượt bạn! Dùng \`-skill <basic|1|2|3|ult>\``);
};
