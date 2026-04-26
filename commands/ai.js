import { GoogleGenerativeAI } from "@google/generative-ai";

// API Key එක මෙතනත් දාන්න හෝ index එකෙන් global එකක් විදිහට ගන්න
const genAI = new GoogleGenerativeAI("AIzaSyBMJBqzFKmvm4In89ZQwqepQINyHTo7YRE");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const command = {
    name: 'ai',
    description: 'Gemini AI සමඟ කතා කිරීමට',
    async execute(sock, from, msg) {
        const body = msg.message.conversation || msg.message.extendedTextMessage?.text || "";
        const text = body.slice(4).trim(); // '.ai ' අකුරු 4 අයින් කර ප්‍රශ්නය පමණක් ගනී

        if (!text) return await sock.sendMessage(from, { text: 'කරුණාකර ප්‍රශ්නයක් අසන්න. (උදා: .ai ලෝකයේ උසම කන්ද කුමක්ද?)' });

        try {
            // බොට් "Typing..." ලෙස පෙන්වීමට
            await sock.sendPresenceUpdate('composing', from);

            const result = await model.generateContent(text);
            const response = await result.response;
            const aiReply = response.text();

            await sock.sendMessage(from, { text: aiReply });
        } catch (error) {
            console.error(error);
            await sock.sendMessage(from, { text: '❌ Gemini AI සම්බන්ධ වීමේ දෝෂයක් ඇති විය.' });
        }
    }
};