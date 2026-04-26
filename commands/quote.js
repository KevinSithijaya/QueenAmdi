export const command = {
    name: 'quote',
    description: 'ආදර්ශ පාඨයක් ලබා ගැනීමට',
    async execute(sock, from, msg) {
        // ආදර්ශ පාඨ ලැයිස්තුව
        const quotes = [
            "“ඔබට කළ හැකි ලොකුම වික්‍රමය වන්නේ ඔබ සිහින දකින ජීවිතය ගත කිරීමයි.” - Oprah Winfrey",
            "“දුෂ්කර මාවත් බොහෝ විට සුන්දර ගමනාන්ත කරා ඔබව රැගෙන යයි.”",
            "“අතීතය වෙනස් කළ නොහැක, නමුත් අනාගතය තවමත් ඔබේ අතේ ඇත.”",
            "“සාර්ථකත්වය යනු වැටෙන හැම වතාවකම නැවත නැගිටීමයි.” - Nelson Mandela",
            "“ඔබේ කාලය සීමිතයි, එබැවින් වෙනත් අයෙකුගේ ජීවිතයක් ගත කරමින් එය නාස්ති නොකරන්න.” - Steve Jobs",
            "“වැඩක් ආරම්භ කිරීමට ඇති හොඳම ක්‍රමය නම් කතාව නතර කර වැඩ පටන් ගැනීමයි.” - Walt Disney",
            "“සැබෑ සතුට ලැබෙන්නේ ඔබ කරන දේ ගැන ඔබ තෘප්තිමත් වන විටයි.”",
            "“අද ඔබ කරන දේ ඔබේ හෙට දවස තීරණය කරයි.”"
        ];

        // අහඹු ලෙස එකක් තෝරා ගැනීම
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

        const quoteMessage = `📜 *Motivational Quote:* \n\n${randomQuote}`;

        await sock.sendMessage(from, { text: quoteMessage });
    }
};