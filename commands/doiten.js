module.exports = {
  name: "doiten",
  aliases: [],

  run: async (client, msg, args, { loadUsers, saveUsers }) => {
    let users = loadUsers();
    let u = users[msg.author.id];
    if (!u) return msg.channel.send("❌ Bạn chưa có nhân vật!");

    if (args.length === 0)
      return msg.channel.send(
        "✏️ Hãy nhập tên mới. Ví dụ: `-doiten TieuLongNu`"
      );

    const newName = args.join(" ");
    if (newName.length > 30)
      return msg.channel.send("❌ Tên quá dài (tối đa 30 ký tự).");

    u.name = newName;
    users[msg.author.id] = u;
    saveUsers(users);

    msg.channel.send(`✅ Tên nhân vật đã đổi thành: **${newName}**`);
  },
};
