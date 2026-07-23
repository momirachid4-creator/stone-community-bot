require('dotenv').config();
const { REST, Routes } = require('discord.js');
const fs = require('fs');
const path = require('path');
const config = require('./config');

const commands = [];

const commandsPath = path.join(__dirname, 'commands');
const folders = fs.readdirSync(commandsPath);

for (const folder of folders) {
  const folderPath = path.join(commandsPath, folder);
  if (!fs.statSync(folderPath).isDirectory()) continue;

  const files = fs.readdirSync(folderPath).filter(f => f.endsWith('.js'));
  for (const file of files) {
    const cmd = require(path.join(folderPath, file));
    if (cmd.data) commands.push(cmd.data.toJSON());
    if (cmd.complete?.data) commands.push(cmd.complete.data.toJSON());
  }
}

const rest = new REST({ version: '10' }).setToken(config.token);

(async () => {
  try {
    console.log(`🚀 جارٍ تسجيل ${commands.length} أمر...`);

    // تسجيل على مستوى السيرفر (فوري) أو Global (يستغرق حتى ساعة)
    const route = config.guildId
      ? Routes.applicationGuildCommands(config.clientId, config.guildId)
      : Routes.applicationCommands(config.clientId);

    const data = await rest.put(route, { body: commands });
    console.log(`✅ تم تسجيل ${data.length} أمر بنجاح!`);

    commands.forEach(c => console.log(`  • /${c.name}`));
  } catch (err) {
    console.error('❌ خطأ في التسجيل:', err);
  }
})();
