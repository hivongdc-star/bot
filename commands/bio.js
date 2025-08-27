module.exports = {
  name: "bio",
  aliases: [],

  run: async (client, msg, args, { loadUsers, saveUsers }) => {
    let users = loadUsers();
    let u = users[msg.author.id];
    if (!u) return msg.channel.send("❌ Bạn chưa có nhân vật!");

    if (args.length === 0)
      return msg.channel.send(
        "📖 Hãy nhập tiểu sử mới. Ví dụ: `-bio Một tu sĩ lang bạt khắp giang hồ`"
      );

    const newBio = args.join(" ");
    if (newBio.length > 150)
      return msg.channel.send("❌ Bio quá dài (tối đa 150 ký tự).");

    u.bio = newBio;
    users[msg.author.id] = u;
    saveUsers(users);

    msg.channel.send(`✅ Bio đã được cập nhật!\n📖 ${newBio}`);
  },
};
