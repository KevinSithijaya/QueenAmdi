export const command = {
    name: 'runtime',
    description: 'බොට් වැඩ කරන කාලය බැලීමට',
    async execute(sock, from, msg) {
        // බොට් පණගැන්වූ වේලාව තත්පර වලින් ලබා ගැනීම
        const seconds = process.uptime();

        // කාලය ගණනය කිරීම
        const d = Math.floor(seconds / (3600 * 24));
        const h = Math.floor((seconds % (3600 * 24)) / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = Math.floor(seconds % 60);

        // කාලය ලස්සනට සකස් කිරීම
        const dDisplay = d > 0 ? `${d}d ` : "";
        const hDisplay = h > 0 ? `${h}h ` : "";
        const mDisplay = m > 0 ? `${m}m ` : "";
        const sDisplay = s > 0 ? `${s}s` : "";

        const runtime = `*--- ⏳ BOT RUNTIME ---*

🚀 *බොට් සක්‍රියව පවතින කාලය:*
${dDisplay}${hDisplay}${mDisplay}${sDisplay}

_දැනට කිසිදු බාධාවකින් තොරව ක්‍රියාත්මක වේ._`;

        await sock.sendMessage(from, { text: runtime });
    }
};