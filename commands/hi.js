export const command = {
    name: 'hi',
    async execute(sock, from, msg) {
        await sock.sendMessage(from, { text: 'හෙලෝ! මම Command Handler එකෙන් වැඩ.' });
    }
};