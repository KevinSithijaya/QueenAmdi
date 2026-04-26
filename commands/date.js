export const command = {
    name: 'date',
    description: 'අද දිනය බැලීමට',
    async execute(sock, from, msg) {
        // ශ්‍රී ලංකාවේ වේලාවට අනුව දිනය ලබා ගැනීම
        const date = new Date().toLocaleDateString('en-GB', {
            timeZone: 'Asia/Colombo',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });

        // සතියේ දිනය ලබා ගැනීම (උදා: Monday)
        const day = new Date().toLocaleDateString('si-LK', { 
            timeZone: 'Asia/Colombo', 
            weekday: 'long' 
        });

        const dateMessage = `📅 *අද දිනය:* ${date}\n🗓️ *සතියේ දිනය:* ${day}`;

        await sock.sendMessage(from, { text: dateMessage });
    }
};