const { EmbedBuilder } = require("discord.js");
const items = require("../data/items");

module.exports = {
  name: "profile",
  aliases: ["p", "avt"],

  run: async (client, msg, args, { loadUsers }) => {
    let users = loadUsers();
    let u = users[msg.author.id];
    if (!u) return msg.channel.send("❌ Bạn chưa có nhân vật!");

    const equip = u.equipped || {};
    const getItemName = (slotId) => {
      if (!slotId) return "❌ Chưa trang bị";
      const item = items.find((it) => it.id === slotId);
      return item ? `${item.icon} ${item.name}` : "❌ Không rõ";
    };

    const embed = new EmbedBuilder()
      .setColor(0x9b59b6)
      .setTitle(`👤 Hồ sơ của ${u.name || msg.author.username}`)
      .setThumbnail(msg.author.displayAvatarURL({ dynamic: true }))
      .setDescription(
        `🏅 Danh hiệu: **${u.title || "Chưa có"}**\n` + // 🔥 thêm dòng danh hiệu
          `🌌 Cảnh giới: **${u.realm}** - Tầng ${u.level}\n` +
          `💎 Linh Thạch: **${u.currency}**\n` +
          `✨ EXP: ${u.exp}\n\n` +
          `📊 **Chỉ số**\n` +
          `⚔️ Công: ${u.stats.atk}\n` +
          `🛡️ Thủ: ${u.stats.def}\n` +
          `🪖 Giáp: ${u.stats.armor}\n` +
          `❤️ HP: ${u.stats.hp}\n` +
          `🔮 MP: ${u.stats.mp}\n` +
          `🔥 Nộ: ${u.stats.rage}\n\n` +
          `🎽 **Trang bị**\n` +
          `⚔️ Vũ khí: ${getItemName(equip.weapon)}\n` +
          `🛡️ Giáp: ${getItemName(equip.armor)}\n` +
          `💍 Nhẫn: ${getItemName(equip.ring)}\n` +
          `🥾 Giày: ${getItemName(equip.boots)}\n\n` +
          `📖 Bio: ${u.bio}`
      );

    msg.channel.send({ embeds: [embed] });
  },
};
