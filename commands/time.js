export const command = {
    name: 'time',
    async execute(sock, from, msg) {
        const time = new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Colombo' });
        await sock.sendMessage(from, { text: `⏰ දැන් ලංකාවේ වෙලාව: ${time}` });
    }
};