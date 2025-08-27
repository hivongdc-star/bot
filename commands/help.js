module.exports = {
  name: "help",
  aliases: ["h"],

  run: async (client, msg) => {
    let output = "📜 **Danh sách lệnh hiện có:**\n\n";
    const printed = new Set();

    client.commands.forEach((cmd) => {
      if (!cmd || !cmd.name) return;
      if (printed.has(cmd.name)) return;

      printed.add(cmd.name);
      let aliasText = "";
      if (cmd.aliases && cmd.aliases.length > 0) {
        aliasText = ` (alias: ${cmd.aliases.map((a) => `-${a}`).join(", ")})`;
      }
      output += `🔹 -${cmd.name}${aliasText}\n`;
    });

    msg.channel.send(output);
  },
};
