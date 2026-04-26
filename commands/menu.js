export const command = {
    name: 'menu',
    async execute(sock, from, msg) {
        const menu = `*--- 🤖 Queen Amdi Menu ---*

📍 *.hi* - හෙලෝ කීමට
⏰ *.time* - වේලාව බැලීමට
📅 *.date* - දිනය බැලීමට
🚀 *.alive* - බොට් පරීක්ෂා කිරීමට
🏓 *.ping* - වේගය බැලීමට
👤 *.owner* - අයිතිකරුගේ විස්තර
🤖 *.bot* - බොට් ගැන විස්තර
🛠️ *.system* - පද්ධති විස්තර
⏳ *.runtime* - වැඩ කළ කාලය
📝 *.quote* - ආදර්ශ පාඨයක්
😂 *.joke* - විහිළුවක් ඇසීමට
🔄 *.restart* - රීස්ටාර්ට් කිරීමට
🔄 *.autoreply* - autoreply සක්‍රිය කිරීමට

*(තවත් කමාන්ඩ්ස් ඉදිරියේදී...)*`;
        await sock.sendMessage(from, { text: menu });
    }
};
