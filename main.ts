import cors from '@elysia/cors';
import { Elysia, t } from 'elysia';
import { Telegraf } from 'telegraf';

const bot = new Telegraf(process.env.BOT_TOKEN!);

bot.launch();

const app = new Elysia()
  .use(cors())
  .guard({
    beforeHandle({ headers, status }) {
      const secret = headers['x-secret'];
      if (secret !== process.env.SECRET) {
        return status(401);
      }
    }
  }, (app) => app
    .post('/save', async ({ body }) => {
      const { srcUrl, pageUrl, topicId, tags } = body;
      const chatId = process.env.CHAT_ID!;
      const caption = `Saved from ${pageUrl}\nTags: ${tags.join(', ')}`;

      try {
        await bot.telegram.sendPhoto(chatId, srcUrl, {
          message_thread_id: parseInt(topicId),
          caption
        });
        console.log(caption);
        return { success: true };
      } catch (error: any) {
        try {
          await bot.telegram.sendPhoto(chatId, srcUrl, { caption });
          return { success: true };
        } catch (fallbackError: any) {
          return { success: false, error: fallbackError.description || fallbackError.message };
        }
      }
    }, {
      body: t.Object({
        srcUrl: t.String(),
        pageUrl: t.String(),
        topicId: t.String(),
        tags: t.Array(t.String())
      })
    }))
  
app.listen(3000);

