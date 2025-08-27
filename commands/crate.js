module.exports = {
  name: "create",
  aliases: ["c"],

  run: async (client, msg, args, { loadUsers, saveUsers }) => {
    let users = loadUsers();
    if (users[msg.author.id])
      return msg.channel.send("❌ Bạn đã có nhân vật rồi!");

    users[msg.author.id] = {
      name: msg.author.username,
      realm: "Luyện Khí",
      element: "Kim", // mặc định (có thể sau cho chọn)
      race: "Nhân",
      currency: 0,
      daily: { last: null, streak: 0 },
      currencyDaily: { last: null, earned: 0 },
      equipped: { weapon: null, armor: null, ring: null, boots: null },
      stats: { atk: 10, def: 10, armor: 10, hp: 100, mp: 100, rage: 0 },
      exp: 0,
      level: 1,
      bio: "Một tu sĩ mới bước vào con đường tu luyện.",
    };

    saveUsers(users);
    msg.channel.send(
      `✅ Nhân vật của bạn đã được tạo!\n⚔️ Chào mừng đến với hành trình tu tiên.`
    );
  },
};
