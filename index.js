
const { Client, GatewayIntentBits } = require("discord.js");
require("dotenv").config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once("ready", () => {
  console.log(`Mavis is online as ${client.user.tag}!`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;

  const text = message.content.toLowerCase();

  if (text.includes("mavis")) {
    await message.reply(
      "✨ Hello Mage! I am Mavis Vermillion, the First Master of Fairy Tail! 🧚"
    );
  }

  if (text === "!guild") {
    await message.reply(
      "🐉 Welcome to Fairy Tail Guild! Every Mage Matters!"
    );
  }
});

client.login(process.env.DISCORD_TOKEN);
