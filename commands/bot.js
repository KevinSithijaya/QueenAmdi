export const command = {
    name: 'bot',
    description: 'බොට් පිළිබඳ විස්තර බැලීමට',
    async execute(sock, from, msg) {
        const botInfo = `*--- 🤖 BOT INFORMATION ---*

🚀 *Name:* Queen Amdi
🛠️ *Version:* 1.0.0 (Beta)
📚 *Library:* @whiskeysockets/baileys
💻 *Platform:* Node.js
⚡ *Prefix:* [ . ]

*විශේෂාංග:*
✅ Command Handler පද්ධතිය
✅ Session ID මගින් ලොග් වීම
✅ සැහැල්ලු සහ වේගවත් ක්‍රියාකාරිත්වය

Adam inc powered by Queen Amdi System.`;

        await sock.sendMessage(from, { 
            text: botInfo,
            contextInfo: {
                externalAdReply: {
                    title: "QUEEN AMDI SYSTEM",
                    body: "Online & Ready",
                    sourceUrl: "https://github.com/", // ඔයාගේ ලින්ක් එකක් ඇත්නම් මෙතනට දාන්න
                    mediaType: 1,
                    renderLargerThumbnail: false
                }
            }
        });
    }
};