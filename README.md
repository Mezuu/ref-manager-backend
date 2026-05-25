# Reference Download Backend

A Telegram bot backend service that receives image URLs via HTTP API and sends them to a specified Telegram group/channel with topic support.

## Features

- REST API endpoint to receive image URLs and metadata
- Automatically sends images to Telegram groups/channels
- Support for Telegram topics/threads
- Automatic fallback if topic doesn't exist
- Secret-based authentication
- Built with Bun, Elysia.js, and Telegraf

## Setup

### Prerequisites

- [Bun](https://bun.sh) runtime
- A Telegram bot token from [@BotFather](https://t.me/botfather)
- A Telegram group/channel chat ID

### Installation

1. Clone the repository and install dependencies:
   ```bash
   bun install
   ```

2. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```

3. Configure your `.env` file:
   ```env
   BOT_TOKEN=your_bot_token_from_botfather
   CHAT_ID=your_telegram_chat_id
   SECRET=your_api_secret_key
   ```

### Getting Your Chat ID

1. Disable privacy mode for your bot:
   - Talk to [@BotFather](https://t.me/botfather)
   - Send `/mybots` → Select your bot → Bot Settings → Group Privacy → Turn off

2. Add the bot to your group and send a message

3. Temporarily add this code to see the chat ID:
   ```typescript
   bot.on('message', (ctx) => {
     console.log('Chat ID:', ctx.chat.id);
     console.log('Topic ID:', ctx.message.message_thread_id);
   });
   ```

### Running the Application

**Development:**
```bash
bun run start
```

**Docker:**
```bash
# Build
docker build -t ref-download-backend .

# Run
docker run -d -p 3000:3000 --env-file .env --name ref-bot ref-download-backend
```

**Docker Compose:**
```bash
docker-compose up -d
```

## API Usage

### POST /save

Send an image to your Telegram group.

**Headers:**
- `x-secret`: Your secret key from `.env`

**Body:**
```json
{
  "srcUrl": "https://example.com/image.jpg",
  "pageUrl": "https://example.com/source-page",
  "topicId": "123",
  "tags": ["reference", "design"]
}
```

**Response:**
```json
{
  "success": true
}
```

**Example:**
```bash
curl -X POST http://localhost:8080/save \
  -H "Content-Type: application/json" \
  -H "x-secret: your_secret" \
  -d '{
    "srcUrl": "https://example.com/image.jpg",
    "pageUrl": "https://example.com/page",
    "topicId": "1",
    "tags": ["art", "reference"]
  }'
```

## Tech Stack

- **Runtime:** [Bun](https://bun.sh)
- **Web Framework:** [Elysia.js](https://elysiajs.com)
- **Telegram Bot:** [Telegraf](https://telegraf.js.org)
