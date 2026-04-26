import gis from 'g-i-s';
import axios from 'axios';

export const command = {
    name: 'img',
    description: 'ඕනෑම පින්තූර 5ක් ලබා ගැනීමට',
    async execute(sock, from, msg, args) {
        try {
            // 1. args තිබේ නම් එයින් නම ගනී, නැතහොත් මැසේජ් එකෙන් කෙලින්ම ගනී
            let text = "";
            if (args && Array.isArray(args) && args.length > 0) {
                text = args.join(' ');
            } else {
                const body = msg.message?.conversation || 
                             msg.message?.extendedTextMessage?.text || 
                             msg.message?.imageMessage?.caption || "";
                // .img කියන කොටස අයින් කර ඉතිරි වචනය ගනී
                text = body.split(/\s+/).slice(1).join(' ');
            }

            if (!text || text.trim() === "") {
                return await sock.sendMessage(from, { text: 'කරුණාකර සෙවිය යුතු පින්තූරයේ නම සඳහන් කරන්න. (උදා: .img car)' });
            }

            await sock.sendMessage(from, { text: `🔍 *${text}* පින්තූර සොයමින් පවතී...` });

            // 2. GIS සෙවුම ආරම්භ කිරීම
            gis(text, async (error, results) => {
                if (error || !results || results.length === 0) {
                    return await sock.sendMessage(from, { text: '❌ පින්තූර කිසිවක් හමු වුණේ නැත.' });
                }

                const topResults = results.slice(0, 15);
                let sentCount = 0;

                for (const res of topResults) {
                    if (sentCount >= 5) break;

                    try {
                        const response = await axios.get(res.url, { 
                            responseType: 'arraybuffer',
                            timeout: 8000,
                            headers: {
                                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36'
                            }
                        });

                        await sock.sendMessage(from, { 
                            image: Buffer.from(response.data),
                            caption: `🖼️ Result: ${sentCount + 1}`
                        }, { quoted: msg });
                        
                        sentCount++;
                    } catch (e) {
                        // Broken links skip කරයි
                        continue;
                    }
                }

                if (sentCount === 0) {
                    await sock.sendMessage(from, { text: '❌ පින්තූර ලැබුණද ඒවා එවිය නොහැකි විය. වෙනත් වචනයක් උත්සාහ කරන්න.' });
                }
            });

        } catch (err) {
            console.error("FINAL ERROR CHECK:", err);
            await sock.sendMessage(from, { text: '❌ පද්ධතියේ දෝෂයක් ඇති විය.' });
        }
    }
};