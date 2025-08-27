const { addXp } = require("./xp");
const { earnFromChat } = require("./currency");
const { loadUsers, saveUsers } = require("./storage");

function handleCommand(client, msg, args, context) {
  const cmdName = args[0].slice(1).toLowerCase();
  const command = client.commands.get(cmdName);
  if (command) {
    command.run(client, msg, args.slice(1), context);
  }
}

function startDispatcher(client) {
  client.on("messageCreate", (msg) => {
    if (msg.author.bot) return;
    const users = loadUsers();
    if (!users[msg.author.id]) return;

    const now = Date.now();
    if (!client.lastXp) client.lastXp = {};
    if (
      !client.lastXp[msg.author.id] ||
      now - client.lastXp[msg.author.id] >= 15000
    ) {
      addXp(msg.author.id, 5);
      client.lastXp[msg.author.id] = now;
    }

    earnFromChat(msg.author.id);

    if (msg.content.startsWith("-")) {
      const args = msg.content.trim().split(/\s+/);
      handleCommand(client, msg, args, { loadUsers, saveUsers });
    }
  });
}

module.exports = { handleCommand, startDispatcher };
