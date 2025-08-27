const {
  EmbedBuilder,
  ActionRowBuilder,
  StringSelectMenuBuilder,
  ComponentType,
} = require("discord.js");
const items = require("../data/items");
const { loadUsers, saveUsers } = require("../utils/dispatcher");

module.exports = {
  name: "shop",
  aliases: ["s"],

  run: async (client, msg) => {
    let users = loadUsers();
    let u = users[msg.author.id];
    if (!u) return msg.channel.send("❌ Bạn chưa có nhân vật!");

    const realm = u.realm || "Luyện Khí";
    const equip = u.equipped || {};
    const available = items.filter((it) => it.realm === realm);

    const embed = new EmbedBuilder()
      .setColor(0xf1c40f)
      .setTitle(`🏪 Shop Trang Bị (${realm})`)
      .setDescription(
        `💎 Bạn có **${u.currency} Linh Thạch**\n\n👉 Chọn một trang bị để mua:`
      );

    const menu = new StringSelectMenuBuilder()
      .setCustomId(`shop-${msg.author.id}`)
      .setPlaceholder("⚔️ Chọn trang bị")
      .addOptions(
        available.map((it) => ({
          label: `${it.icon} ${it.name} - ${it.cost}💎`,
          description: `+ ${Object.entries(it.stats)
            .map(([k, v]) => `${k.toUpperCase()} ${v}`)
            .join(", ")}`,
          value: it.id,
        }))
      );

    const row = new ActionRowBuilder().addComponents(menu);
    const sent = await msg.channel.send({ embeds: [embed], components: [row] });

    const collector = sent.createMessageComponentCollector({
      componentType: ComponentType.StringSelect,
      time: 60_000,
    });

    collector.on("collect", async (interaction) => {
      if (interaction.user.id !== msg.author.id) {
        return interaction.reply({
          content: "❌ Không phải menu của bạn!",
          ephemeral: true,
        });
      }

      const choice = interaction.values[0];
      const item = items.find((it) => it.id === choice);
      if (!item)
        return interaction.reply({
          content: "❌ Item không tồn tại!",
          ephemeral: true,
        });

      if (u.currency < item.cost) {
        return interaction.reply({
          content: "❌ Không đủ Linh Thạch!",
          ephemeral: true,
        });
      }

      u.currency -= item.cost;
      equip[item.slot] = item.id;

      // tăng chỉ số từ trang bị
      for (let stat in item.stats) {
        u.stats[stat] = (u.stats[stat] || 0) + item.stats[stat];
      }

      u.equipped = equip;
      users[msg.author.id] = u;
      saveUsers(users);

      interaction.reply({
        content: `✅ Bạn đã mua & trang bị **${item.icon} ${item.name}**!`,
        ephemeral: true,
      });
    });
  },
};
