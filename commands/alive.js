export const command = {
    name: 'alive',
    description: 'බොට් වැඩදැයි බැලීමට',
    async execute(sock, from, msg) {
        try {
            await sock.sendMessage(from, { 
                image: { url: 'C:\\Users\\BLACK ADAM\\Desktop\\QueenAmdi\\img\\queenamdi.png' }, 
                caption: '🚀 *Queen Amdi Is Alive!* \n\nමම සාර්ථකව සම්බන්ධ වී ඇත.\n\nType *.menu* to see all commands.' 
            });
        } catch (error) {
            console.error("Image එක යැවීමේදී දෝෂයක්:", error);
            // Image එක වැඩ නැත්නම් සාමාන්‍ය text එකක් යවනවා
            await sock.sendMessage(from, { text: '🚀 *Queen Amdi Is Alive!*' });
        }
    }
};