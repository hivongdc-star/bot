const { SKILLS } = require("../utils/skills");

module.exports.run = async (client, msg, args, { loadUsers, saveUsers }) => {
  let users = loadUsers();
  let a = users[msg.author.id];
  if (!a)
    return msg.channel.send("❌ Bạn chưa có nhân vật, hãy dùng `-create`!");

  // tạm giả lập defender (PvP sẽ thay bằng user khác)
  let d = { stats: { def: 10, armor: 10, hp: 200 }, name: "Dummy" };

  let skills = SKILLS[a.element];
  if (!skills) return msg.channel.send("❌ Hệ của bạn chưa có kỹ năng!");

  // nếu không có args thì list skill
  if (args.length === 0) {
    let list = `**Basic:** ${skills.basic.name}\n`;
    skills.mana.forEach((s, i) => {
      list += `**${i + 1}.** ${s.name} (MP ${s.cost.mp})\n`;
    });
    list += `**Ult:** ${skills.rage.name} (Rage 100)`;
    return msg.channel.send(
      `📜 Kỹ năng của bạn:\n${list}\nDùng: \`-skill <basic|1|2|3|ult>\``
    );
  }

  let choice = args[0].toLowerCase();
  let result;

  if (choice === "basic") result = skills.basic.use(a, d);
  else if (["1", "2", "3"].includes(choice))
    result = skills.mana[parseInt(choice) - 1].use(a, d);
  else if (["ult", "ultimate", "rage"].includes(choice))
    result = skills.rage.use(a, d);

  saveUsers(users);
  msg.channel.send(result || "❌ Skill không tồn tại hoặc không dùng được!");
};
