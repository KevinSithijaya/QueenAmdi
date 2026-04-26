export const command = {
    name: 'autoreply',
    description: 'Auto-reply පද්ධතිය සක්‍රිය හෝ අක්‍රිය කරයි',
    async execute(sock, from, msg) {
        const ownerNumber = '94719621217'; // ඔයාගේ අංකය මෙතනට දාන්න
        const body = (msg.message.conversation || msg.message.extendedTextMessage?.text || "");
        const args = body.split(' ');
        const sender = msg.key.remoteJid.split('@')[0];
        const participant = msg.key.participant ? msg.key.participant.split('@')[0] : sender;

        // 1. අයිතිකරුදැයි පරීක්ෂා කිරීම
        if (participant !== ownerNumber && sender !== ownerNumber) {
            return await sock.sendMessage(from, { text: '❌ මෙය පාලනය කිරීමට ඔබට අවසර නැත.' });
        }

        // 2. Argument පරීක්ෂා කිරීම
        if (args[1] === 'on') {
            global.autoReplyStatus = true;
            await sock.sendMessage(from, { text: '✅ *Auto-Reply:* සාර්ථකව සක්‍රිය කරන ලදි.' });
        } 
        else if (args[1] === 'off') {
            global.autoReplyStatus = false;
            await sock.sendMessage(from, { text: '❌ *Auto-Reply:* සාර්ථකව අක්‍රිය කරන ලදි.' });
        } 
        else {
            const status = global.autoReplyStatus ? "ON" : "OFF";
            await sock.sendMessage(from, { 
                text: `⚙️ *Auto-Reply Settings*\n\nදැනට පවතින තත්ත්වය: *${status}*\n\nභාවිතය:\n.autoreply on\n.autoreply off` 
            });
        }
    }
};