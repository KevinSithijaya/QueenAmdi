import { makeWASocket, useMultiFileAuthState, Browsers, DisconnectReason, fetchLatestBaileysVersion } from '@whiskeysockets/baileys';
import { GoogleGenerativeAI } from "@google/generative-ai";
import pino from 'pino';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// =================== [ CONFIGURATION ] ===================
const SESSION_ID = "QueenAmdi!eyJub2lzZUtleSI6eyJwcml2YXRlIjp7InR5cGUiOiJCdWZmZXIiLCJkYXRhIjoiWURjSFBsNTRPMi9CYUlIWlRwRTlJcHVPdUdIMDFhb0lrNmVHWmJxRnJuTT0ifSwicHVibGljIjp7InR5cGUiOiJCdWZmZXIiLCJkYXRhIjoiZWVQTjM5U0pnY0FzdlVDMGNlTkV0MXA0RUpuekdsdExqRlRIbk4ya0xEWT0ifX0sInBhaXJpbmdFcGhlbWVyYWxLZXlQYWlyIjp7InByaXZhdGUiOnsidHlwZSI6IkJ1ZmZlciIsImRhdGEiOiJTQkhnTXM2N0RJNzJIMnM5aW1PVWRjNXpuNitidzRkMEh6OHozclg5Q2tFPSJ9LCJwdWJsaWMiOnsidHlwZSI6IkJ1ZmZlciIsImRhdGEiOiJXcXNqS20ySThqVDBmc0ZONWdFTWhmNHFhTHZkS1B3QUVycDF6ZW9Uem5NPSJ9fSwic2lnbmVkSWRlbnRpdHlLZXkiOnsicHJpdmF0ZSI6eyJ0eXBlIjoiQnVmZmVyIiwiZGF0YSI6ImVOZ3JVT1oxaU1SR2xrRmtkRU05OXJuMUt1WG45bmNoM2czNDhrYWtQV289In0sInB1YmxpYyI6eyJ0eXBlIjoiQnVmZmVyIiwiZGF0YSI6ImtCT0ZxdjBLYkQ5ankrQ29GMjVkdGtNVXVEd3ZVdm9TdEtTMk1sbzdDRWc9In19LCJzaWduZWRQcmVLZXkiOnsia2V5UGFpciI6eyJwcml2YXRlIjp7InR5cGUiOiJCdWZmZXIiLCJkYXRhIjoiOEhYbjVOU1B5aVMrMjJ5eHBpaVplaFBLUmpRd3lEYlFENWQ1SThmSGpsVT0ifSwicHVibGljIjp7InR5cGUiOiJCdWZmZXIiLCJkYXRhIjoiRlVKY1JSZ3MraUl1bDRIZDdqV1o4dGIreTcxcnc1cGgrSHZNSytBcWdYST0ifX0sInNpZ25hdHVyZSI6eyJ0eXBlIjoiQnVmZmVyIiwiZGF0YSI6IkZtM3Q3U094bmptdmtzSTgwRHYrRUVMbTlKQ1BCZXJQbzhZUGZFVGFJQitDZXkxVUxHVjZuMXVYeGVMWVNBS2F2WGZwOFNZOS9RRkkvZVNBN25VZERBPT0ifSwia2V5SWQiOjF9LCJyZWdpc3RyYXRpb25JZCI6NzAsImFkdlNlY3JldEtleSI6ImwraHR6b2UwZ0VkUVpQcTAydSsrbHA0bzFsS0ZFVDQzMCt5TkFidkljRms9IiwicHJvY2Vzc2VkSGlzdG9yeU1lc3NhZ2VzIjpbXSwibmV4dFByZUtleUlkIjo4MTMsImZpcnN0VW51cGxvYWRlZFByZUtleUlkIjo4MTMsImFjY291bnRTeW5jQ291bnRlciI6MCwiYWNjb3VudFNldHRpbmdzIjp7InVuYXJjaGl2ZUNoYXRzIjpmYWxzZX0sInJlZ2lzdGVyZWQiOmZhbHNlLCJyb3V0aW5nSW5mbyI6eyJ0eXBlIjoiQnVmZmVyIiwiZGF0YSI6IkNBSUlEUWdJIn0sImFjY291bnQiOnsiZGV0YWlscyI6IkNPSzJoREVRbVAyMXp3WVlBaUFBS0FBPSIsImFjY291bnRTaWduYXR1cmVLZXkiOiJPSnVITFNoc3V0akhiajFqd1Jtem9kRjUyYVl5Z3QwTWNxZ3I4cS9pZ1JrPSIsImFjY291bnRTaWduYXR1cmUiOiJhcTNYRnVRSDV3djM2a241aFBnc2lKU05XK1pTU041TEg2M2ZvcFJKMmJwUTk4OURtSGh4aHQ3L0kxck43R2ZkUjFBUzJrYi9adUNZaThUblIzMFpBdz09IiwiZGV2aWNlU2lnbmF0dXJlIjoiTDYvUjllRThQSGhWVm5kaW5OWGdlR082Z3B2algrMEdLMy9Xam5sU0VsdUlUUlFlV2t3NDA0VW1xUDRMOTZmWnRjYjlDSnRqeDdLK1dNR1VING1zQXc9PSJ9LCJtZSI6eyJpZCI6Ijk0Nzg3NTI1NDgxOjQ3QHMud2hhdHNhcHAubmV0IiwibGlkIjoiNjYxNjg4ODY5MTkyNzQ6NDdAbGlkIn0sInNpZ25hbElkZW50aXRpZXMiOlt7ImlkZW50aWZpZXIiOnsibmFtZSI6IjY2MTY4ODg2OTE5Mjc0OjQ3QGxpZCIsImRldmljZUlkIjowfSwiaWRlbnRpZmllcktleSI6eyJ0eXBlIjoiQnVmZmVyIiwiZGF0YSI6IkJUaWJoeTBvYkxyWXgyNDlZOEVaczZIUmVkbW1Nb0xkREhLb0svS3Y0b0VaIn19XSwicGxhdGZvcm0iOiJhbmRyb2lkIiwibGFzdEFjY291bnRTeW5jVGltZXN0YW1wIjoxNzc3MTcyMTI4LCJteUFwcFN0YXRlS2V5SWQiOiJBQUFBQUpvRCJ9";
const GEMINI_API_KEY = "AIzaSyBMJBqzFKmvm4In89ZQwqepQINyHTo7YRE"; // <--- මෙතනට API Key එක දාන්න

global.autoReplyStatus = true; 

// Gemini AI Setup
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const aiModel = genAI.getGenerativeModel({ 
    model: "gemini-1.5-flash" 
}, { apiVersion: 'v1' }); // v1beta වෙනුවට v1 පාවිච්චි කිරීම

async function startBot() {
    const authPath = './auth_info';
    if (!fs.existsSync(authPath)) fs.mkdirSync(authPath, { recursive: true });

    if (SESSION_ID && !fs.existsSync(`${authPath}/creds.json`)) {
        try {
            const base64Data = SESSION_ID.replace('QueenAmdi!', '');
            const jsonString = Buffer.from(base64Data, 'base64').toString('utf-8');
            fs.writeFileSync(`${authPath}/creds.json`, jsonString);
            console.log("✅ Session ID සාර්ථකව පිහිටුවන ලදි.");
        } catch (e) {
            console.error("❌ Session ID දෝෂයකි!");
        }
    }

    const { state, saveCreds } = await useMultiFileAuthState(authPath);
    const { version } = await fetchLatestBaileysVersion();

    const sock = makeWASocket({
        auth: state,
        version,
        logger: pino({ level: 'silent' }),
        browser: Browsers.macOS('Desktop')
    });

    sock.ev.on('creds.update', saveCreds);

    // --- Command Loading ---
    const commands = new Map();
    const loadCommands = async () => {
        const commandsPath = path.join(__dirname, 'commands');
        if (!fs.existsSync(commandsPath)) fs.mkdirSync(commandsPath);
        const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));
        for (const file of commandFiles) {
            try {
                const commandModule = await import(`./commands/${file}?update=${Date.now()}`);
                const cmd = commandModule.command;
                commands.set(cmd.name, cmd);
                console.log(`✅ Loaded: ${cmd.name}`);
            } catch (e) {
                console.error(`❌ Error loading ${file}:`, e);
            }
        }
    };
    await loadCommands();

    sock.ev.on('messages.upsert', async (m) => {
        const msg = m.messages[0];
        if (!msg.message || msg.key.fromMe) return;

        const from = msg.key.remoteJid;
        const body = msg.message.conversation || msg.message.extendedTextMessage?.text || "";
        const lowerBody = body.toLowerCase();

        // --- [ 1. AUTO REPLY & AI LOGIC ] ---
// Auto Reply Logic එක ඇතුළේ
// --- [ 1. AUTO REPLY & AI LOGIC ] ---
        if (global.autoReplyStatus && !body.startsWith('.')) {
            if (lowerBody === 'hi' || lowerBody === 'hello') {
                return await sock.sendMessage(from, { text: 'හෙලෝ! මම Queen Amdi. 😊' });
            } 
            
            try {
                await sock.sendPresenceUpdate('composing', from); 
                
                // මෙතන aiModel කියන එක හරියටම තියෙනවාද බලන්න
                const result = await aiModel.generateContent(body); 
                const response = await result.response;
                await sock.sendMessage(from, { text: response.text() });
            } catch (err) {
                console.error("AI Error:", err);
            }
        }
        // --- [ 2. COMMANDS SYSTEM ] ---
        if (body.startsWith('.')) {
            const args = body.slice(1).trim().split(/ +/);
            const commandName = args.shift().toLowerCase();
            const cmd = commands.get(commandName);

            if (cmd) {
                try {
                    await cmd.execute(sock, from, msg);
                } catch (error) {
                    console.error(error);
                    await sock.sendMessage(from, { text: '❌ කමාන්ඩ් එක ක්‍රියාත්මක කිරීමේදී දෝෂයක් ඇතිවිය.' });
                }
            }
        }
    });

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update;
        if (connection === 'open') {
            console.log('\n🚀 Queen Amdi සූදානම්! 🚀');
            console.log('✅ සම්බන්ධතාවය සාර්ථකයි.\n');
        }
        if (connection === 'close') {
            const shouldReconnect = lastDisconnect?.error?.output?.statusCode !== DisconnectReason.loggedOut;
            console.log('🔄 සම්බන්ධතාවය බිඳ වැටුණි. නැවත උත්සාහ කරයි...');
            if (shouldReconnect) startBot();
        }
    });
}

startBot().catch(err => console.error("පද්ධති දෝෂයකි:", err));
