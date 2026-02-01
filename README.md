# WhatsApp Customer Care Bot - Node.js Setup Guide

## What You Have
✅ A customer support bot built with Node.js & Express
✅ Menu-based navigation system
✅ Support ticket submission
✅ Professional customer service responses
✅ Session management for multi-step conversations

---

## Quick Start (5 Steps)

### Step 1: Install Dependencies

In your project folder, run:
```bash
npm install
```

This installs:
- `express` - Web framework
- `twilio` - WhatsApp messaging library

### Step 2: Start Your Bot Server

```bash
npm start
```

Or for auto-restart during development:
```bash
npm run dev
```

You should see:
```
🚀 WhatsApp bot server running on http://localhost:5000
📱 Webhook URL: http://localhost:5000/webhook
```

✅ Your server is now running!

### Step 3: Start ngrok (New Terminal Window)

**Keep your server running**, then open a **NEW terminal** and run:

```bash
ngrok http 5000
```

You'll see something like:
```
Forwarding   https://abc123-def-456.ngrok-free.app -> http://localhost:5000
```

**📋 COPY that HTTPS URL!** (e.g., `https://abc123-def-456.ngrok-free.app`)

### Step 4: Configure Twilio Webhook

1. Go to your **Twilio Console**: https://console.twilio.com
2. Navigate to: **Messaging** → **Try it out** → **Send a WhatsApp message**
3. Click on **Sandbox settings**
4. Find the field: **"When a message comes in"**
5. Paste your ngrok URL + `/webhook`:
   ```
   https://abc123-def-456.ngrok-free.app/webhook
   ```
6. Make sure the dropdown is set to **HTTP POST**
7. Click **Save**

✅ Your bot is now connected!

### Step 5: Test Your Bot! 🎉

Open WhatsApp on your phone and send a message to the Twilio number:

**Try these commands:**
- `hello` or `menu` → Get the main menu
- `1` → Business hours
- `2` → Location
- `3` → Contact info
- `4` → Submit a support ticket
- `5` → Speak to an agent

---

## Customizing Your Bot

Edit the `COMPANY_INFO` object in `server.js`:

```javascript
const COMPANY_INFO = {
  name: 'Your Company Name',           // Change this
  hours: 'Monday-Friday: 9AM-5PM',     // Your hours
  location: 'Your Address',            // Your location
  email: 'support@yourcompany.com',    // Your email
  phone: '+1-234-567-8900'             // Your phone
};
```

Save the file and restart your server.

---

## File Structure

```
your-project/
├── server.js          # Main bot code (this is where the magic happens)
├── package.json       # Dependencies
├── .env.example       # Environment variables template
└── README.md          # This file
```

---

## How It Works

1. **User sends message** → WhatsApp → Twilio
2. **Twilio forwards message** → Your ngrok URL → Your Express server
3. **Your bot processes** → Generates response
4. **Response sent back** → Express → Twilio → WhatsApp → User

---

## Common Issues & Solutions

### ❌ Bot Not Responding?

**Check these:**
1. Is your Node.js server running? (`npm start`)
2. Is ngrok running? (`ngrok http 5000`)
3. Did you update Twilio webhook with the ngrok URL?
4. Is the webhook URL correct? Should be: `https://YOUR-NGROK-URL/webhook`

**Test the webhook:**
```bash
curl http://localhost:5000/status
```
Should return: `{"status":"Bot is running!","active_conversations":0}`

### ❌ "Connection Refused" Error?

- Make sure your server is running on port 5000
- Check if another app is using port 5000
- Try a different port in server.js and restart ngrok

### ❌ ngrok URL Changed?

Free ngrok URLs change every time you restart ngrok. When this happens:
1. Copy the new ngrok URL
2. Update the Twilio webhook again
3. Save

**Pro tip:** Get a free static ngrok URL by creating an account at ngrok.com

### ❌ Getting "Cannot POST /webhook"?

- Your webhook URL might be wrong
- Make sure you added `/webhook` at the end
- Check that the method is POST, not GET

---

## Testing Checklist

Before going live, test these flows:

- [ ] Send `hello` → Should show welcome menu with 5 options
- [ ] Send `1` → Should show business hours
- [ ] Send `2` → Should show location
- [ ] Send `3` → Should show contact info
- [ ] Send `4` → Should ask for ticket description
- [ ] Type any issue → Should create ticket with ID
- [ ] Send `5` → Should show agent contact info
- [ ] Send `menu` → Should return to main menu
- [ ] Send random text → Should say "I didn't understand"

---

## Next Steps - Enhance Your Bot

### Easy Enhancements:
- Add more menu options (FAQ, pricing, product info)
- Add business-specific responses
- Add welcome messages for first-time users

### Intermediate:
- Save tickets to a database (MongoDB, PostgreSQL)
- Add admin dashboard to view tickets
- Send email notifications when tickets are created
- Add business hours checking (auto-response outside hours)

### Advanced:
- Integrate with your CRM (Salesforce, HubSpot)
- Add AI responses using OpenAI API
- Multi-language support
- Rich media (images, PDFs, location sharing)
- Payment processing
- Appointment booking

---

## Useful Commands

```bash
# Start the bot
npm start

# Start with auto-reload (development)
npm run dev

# Check if server is running
curl http://localhost:5000/status

# Start ngrok
ngrok http 5000

# Install new package
npm install package-name

# View server logs
# They appear in the terminal where you ran npm start
```

---

## Environment Variables (Optional)

If you want to send messages programmatically (not just respond), create a `.env` file:

```bash
cp .env.example .env
```

Then fill in your Twilio credentials from the Twilio Console.

---

## Support

**Stuck? Here's what to check:**
1. Server running? ✅
2. ngrok running? ✅
3. Webhook URL updated in Twilio? ✅
4. `/webhook` added to the end? ✅

**Still stuck?**
- Check the terminal logs where your server is running
- Check Twilio debugger: https://console.twilio.com/monitor/debugger

---

## Production Deployment

When ready to deploy (not using ngrok):

1. Deploy to a hosting service:
   - Heroku (easiest)
   - Railway
   - Render
   - DigitalOcean
   - AWS/Google Cloud

2. Update Twilio webhook with your production URL

3. Add a database for storing tickets

4. Add proper error handling and logging

---

**Your bot is ready! 🎉**

Start your server, connect ngrok, and send "hello" to test it out!
