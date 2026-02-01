const express = require('express');
const twilio = require('twilio');

const app = express();
const port = 5000;

// Middleware to parse incoming requests
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Store user states (in production, use a database like MongoDB or Redis)
const userStates = {};

// Company information - CUSTOMIZE THIS!
const COMPANY_INFO = {
  name: 'TechSupport Inc.',
  hours: 'Monday-Friday: 9AM-6PM, Saturday: 10AM-4PM',
  location: '123 Main Street, Lagos, Nigeria',
  email: 'support@techsupport.com',
  phone: '+234-800-123-4567'
};

// Main webhook endpoint for incoming WhatsApp messages
app.post('/webhook', (req, res) => {
  const incomingMsg = req.body.Body.trim().toLowerCase();
  const sender = req.body.From;

  // Create Twilio messaging response
  const twiml = new twilio.twiml.MessagingResponse();

  // Check if user is in a conversation flow
  if (userStates[sender]) {
    handleConversationFlow(sender, incomingMsg, twiml);
  } else {
    handleMainMenu(incomingMsg, twiml, sender);
  }

  // Send response
  res.type('text/xml');
  res.send(twiml.toString());
});

// Handle main menu interactions
function handleMainMenu(incomingMsg, twiml, sender) {
  if (['hi', 'hello', 'hey', 'start', 'menu'].includes(incomingMsg)) {
    twiml.message(`👋 Welcome to ${COMPANY_INFO.name} Customer Support!

How can we help you today?

1️⃣ Business Hours
2️⃣ Our Location
3️⃣ Contact Information
4️⃣ Submit a Support Ticket
5️⃣ Speak to an Agent

Reply with a number (1-5) to continue.`);
  } 
  else if (incomingMsg === '1') {
    twiml.message(`🕐 *Business Hours*

${COMPANY_INFO.hours}

We're here to help during these times!

Reply with *menu* to return to the main menu.`);
  } 
  else if (incomingMsg === '2') {
    twiml.message(`📍 *Our Location*

${COMPANY_INFO.location}

Visit us during business hours!

Reply with *menu* to return to the main menu.`);
  } 
  else if (incomingMsg === '3') {
    twiml.message(`📞 *Contact Information*

Email: ${COMPANY_INFO.email}
Phone: ${COMPANY_INFO.phone}

We're always happy to hear from you!

Reply with *menu* to return to the main menu.`);
  } 
  else if (incomingMsg === '4') {
    userStates[sender] = 'awaiting_ticket_description';
    twiml.message(`🎫 *Support Ticket*

Please describe your issue and we'll get back to you as soon as possible.

Type your message below:`);
  } 
  else if (incomingMsg === '5') {
    twiml.message(`👤 *Speak to an Agent*

Our agents are available during:
${COMPANY_INFO.hours}

Please call us at: ${COMPANY_INFO.phone}
Or email: ${COMPANY_INFO.email}

An agent will respond to you shortly!

Reply with *menu* to return to the main menu.`);
  } 
  else {
    twiml.message(`I didn't understand that. 

Reply with *menu* to see available options.`);
  }
}

// Handle multi-step conversation flows
function handleConversationFlow(sender, incomingMsg, twiml) {
  const state = userStates[sender];

  if (state === 'awaiting_ticket_description') {
    // Generate ticket ID
    const ticketId = `TKT-${Object.keys(userStates).length + 1000}`;

    twiml.message(`✅ *Ticket Submitted Successfully!*

Ticket ID: ${ticketId}

Your issue:
"${incomingMsg}"

We've received your support ticket and will respond within 24 hours via WhatsApp or email.

Reply with *menu* to return to the main menu.`);

    // Clear user state
    delete userStates[sender];
  }
}

// Health check endpoint
app.get('/status', (req, res) => {
  res.json({
    status: 'Bot is running!',
    active_conversations: Object.keys(userStates).length
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.send('WhatsApp Customer Care Bot is running! 🤖');
});

// Start server
app.listen(port, () => {
  console.log(`🚀 WhatsApp bot server running on http://localhost:${port}`);
  console.log(`📱 Webhook URL: http://localhost:${port}/webhook`);
  console.log(`✅ Status check: http://localhost:${port}/status`);
  console.log('\n⚠️  Remember to:');
  console.log('1. Start ngrok: ngrok http 5000');
  console.log('2. Copy the ngrok URL');
  console.log('3. Update Twilio webhook with: YOUR_NGROK_URL/webhook\n');
});