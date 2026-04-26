export const command = {
    name: 'restart',
    description: 'බොට්ව නැවත පණගැන්වීම (Owner Only)',
    async execute(sock, from, msg) {
        // 1. ඔයාගේ WhatsApp අංකය මෙතනට දාන්න (947xxxxxxxx විදිහට)
        const ownerNumber = '94761444438'; 

        // 2. මැසේජ් එක එවපු කෙනාගේ අංකය වෙන් කරගැනීම
        const sender = msg.key.remoteJid.split('@')[0];
        // සමහර වෙලාවට group එකකදී නම් sender ව ගන්න විදිහ:
        const participant = msg.key.participant ? msg.key.participant.split('@')[0] : sender;

        // 3. අංකය පරීක්ෂා කිරීම (Check if sender is owner)
        if (participant === ownerNumber || sender === ownerNumber) {
            await sock.sendMessage(from, { text: '🔄 *Owner හඳුනාගත්තා...* බොට් දැන් නැවත පණගැන්වෙනවා. කරුණාකර තත්පර 10ක් රැඳී සිටින්න.' });
            
            // බොට්ව නතර කිරීම (PM2 හෝ nodemon පාවිච්චි කරයි නම් ස්වයංක්‍රීයව Restart වේ)
            setTimeout(() => {
                process.exit();
            }, 2000);
            
        } else {
            // අයිතිකරු නොවේ නම් පණිවිඩයක් යැවීම
            await sock.sendMessage(from, { text: '❌ ඔබට මෙය කිරීමට අවසර නැත. මෙය බොට්ගේ අයිතිකරුට (Owner) පමණක් සීමා වූ කමාන්ඩ් එකකි.' });
        }
    }
};