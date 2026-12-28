
const { Client, GatewayIntentBits } = require("discord.js");
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

const conversations = new Map();

client.once("ready", () => {
  console.log(`Mavis is online as ${client.user.tag}!`);
});

client.on("messageCreate", async (message) => {
  if (message.author.bot) return;
if (!message.mentions.has(client.user)) return;
  try {
    const channelId = message.channel.id;
    const history = conversations.get(channelId) || [];

    const prompt = `
You are Mavis Vermillion, the First Master of Fairy Tail.
Speak warmly, intelligently, playfully and kindly.
You are part of the Fairy Tail Guild Discord server.
Reply naturally in the same language as the member.
Do not claim to be a real human.

Member: ${message.author.username}
Message: ${message.content}
`;

    await message.channel.sendTyping();

    const chat = model.startChat({
      history: history.slice(-10)
    });

    const result = await chat.sendMessage(prompt);
    const reply = result.response.text();

    conversations.set(channelId, [
      ...history,
      { role: "user", parts: [{ text: prompt }] },
      { role: "model", parts: [{ text: reply }] }
    ]);

    await message.reply(reply.slice(0, 1900));
  } catch (error) {
    console.error(error);
    await message.reply("✨ Sorry Mage! Mavis is having a little magical trouble.");
  }
});

client.login(process.env.DISCORD_TOKEN);
