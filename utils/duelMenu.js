const {
  ActionRowBuilder,
  StringSelectMenuBuilder,
  EmbedBuilder,
  ComponentType,
} = require("discord.js");
const { skills } = require("./skills");
const { applySkill, endDuel } = require("./duel");

async function sendDuelMenu(client, state, playerId, opponentId) {
  const player = state.players[playerId];
  const opponent = state.players[opponentId];
  const skillSet = skills[player.element] || skills["Kim"];

  const embed = new EmbedBuilder()
    .setColor(0xe74c3c)
    .setTitle("⚔️ Trận đấu")
    .setDescription(
      `👤 **${player.name}**\n❤️ HP: ${player.hp}\n🔮 MP: ${player.mp}\n🔥 Nộ: ${player.rage}\n\n` +
        `👤 **${opponent.name}**\n❤️ HP: ${opponent.hp}\n🔮 MP: ${opponent.mp}\n🔥 Nộ: ${opponent.rage}\n\n` +
        `👉 Đến lượt bạn ra chiêu!`
    );

  const menu = new StringSelectMenuBuilder()
    .setCustomId(`duel-${playerId}`)
    .setPlaceholder("Chọn kỹ năng")
    .addOptions(
      skillSet.map((s, i) => ({
        label: `${s.name}`,
        description: `MP: ${s.cost} | +Nộ: ${s.rage}`,
        value: String(i),
      }))
    );

  const row = new ActionRowBuilder().addComponents(menu);

  const user = await client.users.fetch(playerId);
  const sent = await user.send({ embeds: [embed], components: [row] });

  const collector = sent.createMessageComponentCollector({
    componentType: ComponentType.StringSelect,
    time: 60_000,
  });

  collector.on("collect", async (interaction) => {
    if (interaction.user.id !== playerId) {
      return interaction.reply({
        content: "❌ Không phải lượt của bạn!",
        ephemeral: true,
      });
    }

    const idx = parseInt(interaction.values[0]);
    const {
      result,
      state: newState,
      error,
    } = applySkill(state, playerId, opponentId, idx);

    if (error) {
      return interaction.reply({ content: error, ephemeral: true });
    }

    interaction.reply(result);

    if (newState.finished) {
      endDuel(newState.id);
      return;
    }

    // gửi menu cho đối phương
    await sendDuelMenu(client, newState, opponentId, playerId);
  });
}

module.exports = { sendDuelMenu };
