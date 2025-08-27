const { Client, GatewayIntentBits, Collection } = require("discord.js");
const fs = require("fs");
const { startDispatcher } = require("./utils/dispatcher");
const aliases = require("./utils/aliases");
require("dotenv").config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages,
  ],
  partials: ["CHANNEL"],
});

client.commands = new Collection();

// load commands
fs.readdirSync("./commands").forEach((file) => {
  if (file.endsWith(".js")) {
    const cmd = require(`./commands/${file}`);
    client.commands.set(cmd.name, cmd);

    if (cmd.aliases) {
      cmd.aliases.forEach((alias) => {
        client.commands.set(alias, cmd);
      });
    }
    if (aliases[cmd.name]) {
      aliases[cmd.name].forEach((alias) => {
        client.commands.set(alias, cmd);
      });
    }
  }
});

client.once("ready", () => {
  console.log(`✅ Bot đã đăng nhập: ${client.user.tag}`);
});

startDispatcher(client);
client.login(process.env.BOT_TOKEN);
