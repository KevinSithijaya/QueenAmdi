export const command = {
    name: 'owner',
    async execute(sock, from, msg) {
        const vcard = 'BEGIN:VCARD\n' + 'VERSION:3.0\n' + 'FN:Adam\n' + 'ORG:Queen Amdi Owner;\n' + 'TEL;type=CELL;type=VOICE;waid=94761444438:+94761444438\n' + 'END:VCARD';
        await sock.sendMessage(from, {
            contacts: { displayName: 'Adam', contacts: [{ vcard }] }
        });
    }
};