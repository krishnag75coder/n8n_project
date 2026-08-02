// Suman Saree Wale - WhatsApp AI Messaging Agent Studio

export const INITIAL_CHATS = [
  {
    id: 'chat-priya',
    name: 'Priya (Suman Saree AI Assistant)',
    phone: '+91 98765 43210',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    unread: 0,
    online: true,
    lastSeen: 'online',
    messages: [
      {
        id: 'm-1',
        sender: 'agent',
        text: 'Namaste! Welcome to **Suman Saree Wale**, Bada Bazar, Dibai, Bulandshahr - 202393. 🙏',
        time: '10:00 AM',
        status: 'read'
      },
      {
        id: 'm-2',
        sender: 'agent',
        text: 'Aapko kis cheez ki requirement hai?\n\n1. 🥻 Banarasi & Designer Sarees\n2. 👗 Ladies Suits & Lehengas\n3. 👔 Gents Pants & Shirts\n4. 📍 Shop Address & Video Call Shopping',
        time: '10:01 AM',
        status: 'read',
        buttons: ['Banarasi Sarees Catalog', 'Ladies Suits Offer', 'Gents Pants/Shirts', 'Shop Location Dibai']
      }
    ]
  },
  {
    id: 'chat-rahul',
    name: 'Rahul (Gents Wear Sales)',
    phone: '+91 98765 43211',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    unread: 1,
    online: true,
    lastSeen: 'online',
    messages: [
      {
        id: 'm-101',
        sender: 'agent',
        text: 'Hello Sir! Suman Saree Wale me Gents Shirts & Pants par Flat 40% OFF chal raha hai.',
        time: '09:45 AM',
        status: 'read'
      }
    ]
  }
];

export const BUSINESS_TEMPLATES = [
  {
    id: 'tmpl_catalog',
    name: '🥻 Suman Saree Wale - Festive Catalog',
    text: 'Namaste! Suman Saree Wale (Bada Bazar Dibai) me new collection aa gaya hai! Pure Silk Sarees at ₹2,499 & Designer Suits at ₹1,299. Tap below to place an AI Voice Call or chat with us.'
  },
  {
    id: 'tmpl_location',
    name: '📍 Store Location & Timings',
    text: 'Address: Suman Saree Wale, Bada Bazar, Dibai, Bulandshahr - 202393 (Near PNB Bank). Timings: 9:00 AM to 9:00 PM (Open All Days).'
  },
  {
    id: 'tmpl_n8n_order',
    name: '⚡ n8n Order Confirmation',
    text: 'Order Received! Your video call shopping appointment with Suman Saree Wale Dibai has been booked via n8n workflow.'
  }
];

export class MessageAgentManager {
  constructor() {
    this.chats = JSON.parse(JSON.stringify(INITIAL_CHATS));
    this.activeChatId = 'chat-priya';
    this.isTyping = false;
  }

  getActiveChat() {
    return this.chats.find(c => c.id === this.activeChatId) || this.chats[0];
  }

  setActiveChat(id) {
    this.activeChatId = id;
    const chat = this.getActiveChat();
    if (chat) chat.unread = 0;
  }

  sendMessage(text, type = 'text', mediaUrl = null) {
    const chat = this.getActiveChat();
    if (!chat) return null;

    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      type,
      mediaUrl,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent'
    };

    chat.messages.push(newMsg);

    setTimeout(() => { newMsg.status = 'delivered'; }, 500);
    setTimeout(() => { newMsg.status = 'read'; }, 1000);

    return newMsg;
  }

  triggerAIReply(userText, onTypingStart, onReply) {
    const chat = this.getActiveChat();
    if (!chat) return;

    this.isTyping = true;
    if (onTypingStart) onTypingStart();

    setTimeout(() => {
      this.isTyping = false;
      let replyText = "";
      const lower = userText.toLowerCase();

      if (lower.includes('address') || lower.includes('location') || lower.includes('dibai') || lower.includes('bazar')) {
        replyText = "📍 **Suman Saree Wale Address**:\nBada Bazar, Dibai, Bulandshahr - 202393 (Near PNB Bank).\nTimings: 9:00 AM - 9:00 PM (Daily).";
      } else if (lower.includes('saree') || lower.includes('silk') || lower.includes('banarasi')) {
        replyText = "🥻 **Sarees Collection**:\n• Pure Banarasi Silk: ₹2,499 (50% OFF)\n• Chiffon Daily Sarees: ₹799\n• Georgette & Kanjivaram Sarees available!\n\nCall our AI agent to book live video viewing.";
      } else if (lower.includes('suit') || lower.includes('anarkali') || lower.includes('lehenga')) {
        replyText = "👗 **Suits & Lehengas**:\n• Anarkali Suit Set: ₹1,899\n• Bridal Velvet Lehenga: ₹4,999\n• Unstitched Suits starting at ₹999.";
      } else if (lower.includes('shirt') || lower.includes('pant') || lower.includes('gents')) {
        replyText = "👔 **Gents Collection**:\n• Branded Cotton Shirts & Formal Pants Combo: ₹1,299\n• Linen Shirts & Stretch Trousers: ₹999.";
      } else if (lower.includes('call') || lower.includes('phone') || lower.includes('voice')) {
        replyText = "📞 Click the **'Voice Call AI Agent'** button above to speak directly with Priya (Suman Saree AI Assistant) live on your phone/browser!";
      } else {
        const replies = [
          "Thank you for contacting Suman Saree Wale, Dibai! Our n8n workflow has saved your request. Would you like to place a live voice call to discuss saree colors?",
          "Dhanyawad! Humare paas marriage season ke liye sabhi naye designer sarees aur gents suits aage hain. Visit Bada Bazar Dibai today!",
          "Aapki requirement n8n database me lock ho gayi hai. Suman Saree Wale se discount coupon aapke number par send kar diya gaya hai!"
        ];
        replyText = replies[Math.floor(Math.random() * replies.length)];
      }

      const replyMsg = {
        id: `msg-ai-${Date.now()}`,
        sender: 'agent',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read'
      };

      chat.messages.push(replyMsg);
      if (onReply) onReply(replyMsg);
    }, 1500);
  }
}

export const messageAgentManager = new MessageAgentManager();
