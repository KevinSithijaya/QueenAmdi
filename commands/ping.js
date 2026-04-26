export const command = {
    name: 'ping',
    async execute(sock, from, msg) {
        const start = Date.now();
        await sock.sendMessage(from, { text: 'Testing Speed...' });
        const end = Date.now();
        await sock.sendMessage(from, { text: `🏓 *Pong!* \nSpeed: ${end - start}ms` });
    }
};