require('dotenv').config();

module.exports = {
  token: process.env.BOT_TOKEN,
  clientId: process.env.CLIENT_ID,
  guildId: process.env.GUILD_ID,

  // العملة
  currency: '🪙',
  currencyName: 'قطعة ذهبية',

  // ألوان الـ Embed
  colors: {
    primary: 0x2ECC71,   // أخضر ماينكرافت
    gold: 0xF1C40F,      // ذهبي
    error: 0xE74C3C,     // أحمر خطأ
    info: 0x3498DB,      // أزرق معلومات
    rare: 0x9B59B6,      // بنفسجي نادر
    epic: 0x1ABC9C,      // فيروزي ملحمي
    legendary: 0xFF6B35, // برتقالي أسطوري
    dark: 0x2C3E50,      // داكن
  },

  // صورة التاجر
  merchantImage: 'https://mc-heads.net/avatar/MHF_Villager/64',

  // رابط الصور
  itemImageBase: 'https://mc-heads.net/item/',

  // الوظائف وتفاصيلها
  jobs: {
    miner: {
      name: '⛏️ عامل مناجم',
      emoji: '⛏️',
      id: 'miner',
      description: 'يستخرج الخامات من أعماق الأرض',
      questItems: ['stone', 'coal', 'iron_ore', 'gold_ore', 'diamond'],
    },
    farmer: {
      name: '🌾 مزارع',
      emoji: '🌾',
      id: 'farmer',
      description: 'يزرع ويحصد المحاصيل الزراعية',
      questItems: ['wheat', 'carrot', 'potato', 'melon_slice', 'pumpkin'],
    },
    lumberjack: {
      name: '🪓 حطّاب',
      emoji: '🪓',
      id: 'lumberjack',
      description: 'يقطع الأشجار ويجمع الأخشاب',
      questItems: ['oak_log', 'birch_log', 'spruce_log', 'jungle_log', 'acacia_log'],
    },
    hunter: {
      name: '🏹 صياد',
      emoji: '🏹',
      id: 'hunter',
      description: 'يصطاد المخلوقات ويجمع غنائمها',
      questItems: ['leather', 'feather', 'bone', 'gunpowder', 'ender_pearl'],
    },
    alchemist: {
      name: '⚗️ خيميائي',
      emoji: '⚗️',
      id: 'alchemist',
      description: 'يصنع الجواهر والإكسيرات السحرية',
      questItems: ['glass_bottle', 'blaze_powder', 'nether_wart', 'ghast_tear', 'magma_cream'],
    },
  },

  // رتب الوظيفة
  jobRanks: [
    { rank: 0, name: 'مبتدئ', daily: 100, questXP: 50, questCoins: 80 },
    { rank: 1, name: 'متدرب', daily: 250, questXP: 100, questCoins: 200 },
    { rank: 2, name: 'محترف', daily: 500, questXP: 200, questCoins: 500 },
    { rank: 3, name: 'خبير', daily: 1000, questXP: 400, questCoins: 1200 },
    { rank: 4, name: 'أسطورة', daily: 2500, questXP: 800, questCoins: 3000 },
  ],

  // XP المطلوب للترقي
  rankUpXP: [0, 500, 1500, 4000, 10000],

  // الصناديق
  crates: {
    wooden: {
      id: 'wooden',
      name: '📦 صندوق خشبي',
      emoji: '📦',
      price: 500,
      color: 0x8B4513,
      rarityWeights: { common: 75, rare: 20, epic: 5, legendary: 0 },
    },
    golden: {
      id: 'golden',
      name: '🪙 صندوق ذهبي',
      emoji: '🪙',
      price: 2000,
      color: 0xFFD700,
      rarityWeights: { common: 40, rare: 40, epic: 18, legendary: 2 },
    },
    netherite: {
      id: 'netherite',
      name: '🔱 صندوق نيثرايت',
      emoji: '🔱',
      price: 8000,
      color: 0x4A3728,
      rarityWeights: { common: 10, rare: 30, epic: 45, legendary: 15 },
    },
  },

  // تجديد المخزون كل X ساعة
  stockRefreshHours: 6,
};
