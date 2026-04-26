import os from 'os';

export const command = {
    name: 'system',
    description: 'පද්ධති විස්තර බැලීමට',
    async execute(sock, from, msg) {
        // RAM විස්තර (Bytes වලින් ලැබෙන නිසා GB වලට හරවනවා)
        const totalRAM = (os.totalmem() / Math.pow(1024, 3)).toFixed(2);
        const freeRAM = (os.freemem() / Math.pow(1024, 3)).toFixed(2);
        const usedRAM = (totalRAM - freeRAM).toFixed(2);

        // System තොරතුරු
        const platform = os.platform();
        const architecture = os.arch();
        const nodeVersion = process.version;
        const uptime = process.uptime();

        // Uptime එක පැය, විනාඩි වලට හැරවීම
        const hours = Math.floor(uptime / 3600);
        const minutes = Math.floor((uptime % 3600) / 60);

        const systemInfo = `*--- 💻 SYSTEM INFORMATION ---*

🖥️ *Platform:* ${platform} (${architecture})
⚙️ *Node.js:* ${nodeVersion}
📟 *Total RAM:* ${totalRAM} GB
📊 *Used RAM:* ${usedRAM} GB
📉 *Free RAM:* ${freeRAM} GB
⏳ *Bot Uptime:* පැය ${hours}, විනාඩි ${minutes}

_System is running smoothly..._`;

        await sock.sendMessage(from, { text: systemInfo });
    }
};