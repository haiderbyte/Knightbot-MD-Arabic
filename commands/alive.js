const settings = require("../settings");
async function aliveCommand(sock, chatId, message) {
    try {
        const message1 = `*🤖 البوت العربي نشط!*\n\n` +
                       `*الإصدار:* ${settings.version}\n` +
                       `*الحالة:* متصل\n` +
                       `*الوضع:* عام\n\n` +
                       `*🌟 الميزات:*\n` +
                       `• إدارة المجموعات\n` +
                       `• الحماية من الروابط\n` +
                       `• الأوامر الترفيهية\n` +
                       `• والمزيد!\n\n` +
                       `أرسل *.مساعدة* لعرض الأوامر`;

        await sock.sendMessage(chatId, {
            text: message1,
            contextInfo: {
                forwardingScore: 999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                    newsletterJid: '120363161513685998@newsletter',
                    newsletterName: 'البوت العربي',
                    serverMessageId: -1
                }
            }
        }, { quoted: message });
    } catch (error) {
        console.error('خطأ في أمر النشاط:', error);
        await sock.sendMessage(chatId, { text: 'البوت نشط ويعمل!' }, { quoted: message });
    }
}

module.exports = aliveCommand;