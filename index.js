require('dotenv').config();
const { Client, GatewayIntentBits, Partials, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');
const config = require('./config');

// ══════════════════════════════════
//  إنشاء الـ Client
// ══════════════════════════════════
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages,
  ],
  partials: [Partials.Channel, Partials.Message],
});

client.commands = new Collection();

// ══════════════════════════════════
//  تحميل الأوامر
// ══════════════════════════════════
const commandsPath = path.join(__dirname, 'commands');
const commandFolders = fs.readdirSync(commandsPath);

for (const folder of commandFolders) {
  const folderPath = path.join(commandsPath, folder);
  if (!fs.statSync(folderPath).isDirectory()) continue;

  const commandFiles = fs.readdirSync(folderPath).filter(f => f.endsWith('.js'));
  for (const file of commandFiles) {
    const cmd = require(path.join(folderPath, file));

    // الأمر الرئيسي
    if (cmd.data && cmd.execute) {
      client.commands.set(cmd.data.name, cmd);
      console.log(`📦 أمر محمل: /${cmd.data.name}`);
    }

    // أمر complete (مدمج مع quest.js)
    if (cmd.complete?.data && cmd.complete?.execute) {
      client.commands.set(cmd.complete.data.name, cmd.complete);
      console.log(`📦 أمر محمل: /${cmd.complete.data.name}`);
    }
  }
}

// ══════════════════════════════════
//  تحميل الأحداث
// ══════════════════════════════════
const eventsPath = path.join(__dirname, 'events');
const eventFiles = fs.readdirSync(eventsPath).filter(f => f.endsWith('.js'));

for (const file of eventFiles) {
  const event = require(path.join(eventsPath, file));
  if (event.once) {
    client.once(event.name, (...args) => event.execute(...args));
  } else {
    client.on(event.name, (...args) => event.execute(...args));
  }
  console.log(`⚡ حدث محمل: ${event.name}`);
}

// ══════════════════════════════════
//  التحقق من التوكن
// ══════════════════════════════════
if (!config.token) {
  console.error('❌ لم يتم العثور على BOT_TOKEN! تأكد من إضافة المتغير في secrets.');
  process.exit(1);
}

if (!config.clientId) {
  console.error('❌ لم يتم العثور على CLIENT_ID!');
  process.exit(1);
}

// ══════════════════════════════════
//  تشغيل البوت
// ══════════════════════════════════
client.login(config.token).catch(err => {
  console.error('❌ فشل تسجيل الدخول:', err.message);
  process.exit(1);
});
