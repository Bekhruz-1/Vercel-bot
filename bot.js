const { Telegraf, Markup } = require("telegraf");
const bot = new Telegraf("7757031150:AAEDwknP-OXfl4DDcLBZzbwc6fjVJQ_FIHw");

bot.start((ctx) => ctx.reply("Assalomu alaykum! " + ctx.from.first_name));
bot.help((ctx) => ctx.reply("Biror gap yuboring"));
bot.on("text", (ctx) => ctx.reply(ctx.message.text));

















module.exports = bot;