export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("OK");
    }

    const update = await request.json();
    const message = update.message;

    if (message && message.text === "/start") {
      const chatId = message.chat.id;

      await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: "👋 أهلاً بك يا Ahmad!\n✅ البوت يعمل بنجاح على Cloudflare"
        })
      });
    }

    return new Response("OK");
  }
};
