export const command = {
    name: 'joke',
    async execute(sock, from, msg) {
        const jokes = [
            "ඇයි වවුලෝ දවල්ට නිදන්නේ? නයිට් ෂිෆ්ට් කරන නිසා! 😂",
            "හාවා ඇයි කැරට් කන්නේ? කවදාහරි හාවෙක් කණ්ණාඩි දාලා ඉන්නවා දැකලා තියෙනවද? 🐰",
            "දොස්තර: ඔයාට ලෙඩක් නැහැ, මේක මානසික ප්‍රශ්නයක්. \nලෙඩා: එහෙනම් දොස්තර මහත්තයා මගේ මානසිකත්වයට බෙහෙත් දෙන්න! 😂"
        ];
        const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
        await sock.sendMessage(from, { text: randomJoke });
    }
};