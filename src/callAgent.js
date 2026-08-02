// Suman Saree Wale - WhatsApp AI Calling Agent Manager

export const CLOTHING_PRODUCTS = [
  {
    id: 'prod-1',
    category: 'saree',
    name: 'Pure Banarasi Silk Saree (Kanjivaram Zari)',
    price: '₹2,499',
    oldPrice: '₹4,999',
    discount: '50% OFF',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500&auto=format&fit=crop&q=80',
    description: 'Traditional royal maroon silk saree with heavy gold zari border work. Perfect for weddings & festive occasions.'
  },
  {
    id: 'prod-2',
    category: 'suit',
    name: 'Designer Anarkali Suit Set (Heavy Dupatta)',
    price: '₹1,899',
    oldPrice: '₹3,299',
    discount: '42% OFF',
    image: 'https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500&auto=format&fit=crop&q=80',
    description: 'Premium embroidered Georgette Anarkali suit with matching pants and designer dupatta.'
  },
  {
    id: 'prod-3',
    category: 'gents',
    name: 'Royal Cotton Kurta & Formal Shirt-Pant Combo',
    price: '₹1,299',
    oldPrice: '₹2,199',
    discount: '40% OFF',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&auto=format&fit=crop&q=80',
    description: 'Pure cotton gents shirt & trouser set + Festive Kurta collection for men.'
  },
  {
    id: 'prod-4',
    category: 'saree',
    name: 'Chiffon & Georgette Daily Wear Saree',
    price: '₹799',
    oldPrice: '₹1,499',
    discount: '46% OFF',
    image: 'https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=500&auto=format&fit=crop&q=80',
    description: 'Lightweight, soft printed chiffon saree with matching unstitched blouse piece.'
  },
  {
    id: 'prod-5',
    category: 'lehenga',
    name: 'Bridal Velvet Lehenga Choli Set',
    price: '₹4,999',
    oldPrice: '₹9,999',
    discount: '50% OFF',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop&q=80',
    description: 'Heavy embroidery hand-work bridal lehenga in royal red and gold velvet.'
  },
  {
    id: 'prod-6',
    category: 'gents',
    name: 'Slim Fit Designer Linen Shirt & Trousers',
    price: '₹999',
    oldPrice: '₹1,899',
    discount: '47% OFF',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500&auto=format&fit=crop&q=80',
    description: 'Breathable linen shirt paired with stretch formal pants for modern gents.'
  }
];

export const AGENT_PERSONAS = [
  {
    id: 'priya_saree',
    name: 'Priya - Senior Saree Specialist AI',
    role: 'Sarees, Lehengas & Festive Wear Expert',
    number: '+91 98765 43210 (Suman Saree Wale)',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    greeting: "Namaste! Welcome to Suman Saree Wale, Bada Bazar Dibai. Main Priya bol rahi hoon. Aaj aapko Banarasi Sarees, Designer Suits ya Lehengas me kya dekhna hai?",
    prompt: 'You are Priya, the chief AI Sales Assistant at Suman Saree Wale in Bada Bazar, Dibai, Bulandshahr. You speak fluent English and Hindi, are warm, welcoming, expert in sarees, suits, pants, and shirts, and help customers book orders or video call appointments via n8n.',
    kb: {
      location: 'Humari dukaan Bada Bazar, Dibai, Bulandshahr - 202393 me hai. Main market me PNB bank ke paas!',
      saree: 'Humare paas Banarasi Silk Sarees (₹2,499), Kanjivaram, Chiffon (₹799), Cotton aur Georgette Sarees ka sabse bada collection hai.',
      suit: 'Punjabi Suits, Anarkali Suits, aur Designer Readymade Suits ₹1,299 se start hain.',
      gents: 'Gents ke liye Pure Cotton Shirts, Formal Pants, Trousers aur Kurta Pajama ₹999 combo me available hain.',
      discount: 'Abhi Festive Special offer me sabhi Sarees aur Suits par up to 50% Flat Discount chal raha hai!',
      booking: 'Main aapka order book kar sakti hoon aur n8n WhatsApp workflow ke zariye aapko bill aur photo bhej sakti hoon!'
    }
  },
  {
    id: 'rahul_gents',
    name: 'Rahul - Gents Wear Assistant AI',
    role: 'Pants, Shirts & Men Collection',
    number: '+91 98765 43211 (Suman Saree Wale)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    greeting: "Namaste Sir! Suman Saree Wale se Rahul bol raha hoon. Gents Shirts, Pants aur Suitings me aapko kya requirement hai?",
    prompt: 'You are Rahul, Gents Fashion Specialist at Suman Saree Wale, Dibai.',
    kb: {
      location: 'Bada Bazar, Dibai, Bulandshahr - 202393.',
      shirt: 'Branded Linen & Cotton Shirts starting at ₹499.',
      pants: 'Formal & Casual Stretch Trousers starting at ₹699.'
    }
  }
];

export class CallAgentManager {
  constructor() {
    this.currentAgent = AGENT_PERSONAS[0];
    this.callState = 'IDLE';
    this.callDuration = 0;
    this.durationTimer = null;
    this.transcripts = [];
    this.callHistory = [
      {
        id: 'call-ss-101',
        agentName: 'Priya - Senior Saree Specialist AI',
        number: '+91 98765 43210',
        type: 'Incoming Call',
        timestamp: '11:15 AM',
        duration: '03:20',
        sentiment: 'High Purchase Intent (Silk Saree)',
        status: 'Order Booking Triggered (n8n)'
      },
      {
        id: 'call-ss-102',
        agentName: 'Rahul - Gents Wear Assistant AI',
        number: '+91 98765 43211',
        type: 'Outgoing Call',
        timestamp: '10:05 AM',
        duration: '01:45',
        sentiment: 'Inquired Shirt/Pant Combo',
        status: 'Catalog Sent on WhatsApp'
      }
    ];
  }

  setAgent(agentId) {
    const found = AGENT_PERSONAS.find(a => a.id === agentId);
    if (found) this.currentAgent = found;
  }

  generateAIResponse(userInput) {
    const input = userInput.toLowerCase();
    const kb = this.currentAgent.kb;

    if (input.includes('address') || input.includes('location') || input.includes('kahan') || input.includes('dibai') || input.includes('bulandshahr') || input.includes('bazar')) {
      return kb.location || "Suman Saree Wale is located at Bada Bazar, Dibai, Bulandshahr - 202393!";
    }
    if (input.includes('saree') || input.includes('sari') || input.includes('banarasi') || input.includes('silk')) {
      return kb.saree || "Our Banarasi Silk Sarees start at just ₹2,499 with 50% discount. We also have Chiffon and Georgette sarees from ₹799.";
    }
    if (input.includes('suit') || input.includes('anarkali') || input.includes('dupatta') || input.includes('kurti')) {
      return kb.suit || "We have designer Anarkali and Punjabi suits starting at ₹1,299 with heavy dupattas!";
    }
    if (input.includes('pant') || input.includes('shirt') || input.includes('gents') || input.includes('men')) {
      return kb.gents || "For Gents, we have pure cotton shirts, formal stretch trousers, and Kurta pajama sets starting at ₹999.";
    }
    if (input.includes('discount') || input.includes('offer') || input.includes('price') || input.includes('rate')) {
      return kb.discount || "We are running a special festive offer with flat 50% off on selected Sarees and Suits!";
    }
    if (input.includes('book') || input.includes('order') || input.includes('video') || input.includes('whatsapp')) {
      return kb.booking || "I can lock your order right now and trigger our n8n automated WhatsApp pipeline to send you live video call photos!";
    }

    const responses = [
      `Aap Suman Saree Wale, Bada Bazar Dibai me kabhi bhi aakar visit kar sakte hain! Hum subah 9 baje se raat 9 baje tak open rehte hain. Saree ki photos WhatsApp par bhejoon?`,
      `Very good choice! Humare paas wedding season ke liye special Kanjivaram aur Organza Sarees available hain. n8n WhatsApp workflow se aapko catalog send kar diya hai.`,
      `Thank you for calling Suman Saree Wale, Dibai! Aapka contact number n8n system me store ho gaya hai. Hum aapko instant 10% extra discount coupon bhej rahe hain!`
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  }

  addTranscriptLine(speaker, text) {
    const line = {
      speaker,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    };
    this.transcripts.push(line);
    return line;
  }

  startDurationTimer(onTick) {
    this.callDuration = 0;
    if (this.durationTimer) clearInterval(this.durationTimer);
    this.durationTimer = setInterval(() => {
      this.callDuration++;
      const mins = String(Math.floor(this.callDuration / 60)).padStart(2, '0');
      const secs = String(this.callDuration % 60).padStart(2, '0');
      if (onTick) onTick(`${mins}:${secs}`);
    }, 1000);
  }

  stopDurationTimer() {
    if (this.durationTimer) {
      clearInterval(this.durationTimer);
      this.durationTimer = null;
    }
  }

  getWebhookPayload() {
    return {
      event: 'suman_saree_wale_call_lead',
      business: {
        name: 'Suman Saree Wale',
        address: 'Bada Bazar, Dibai, Bulandshahr - 202393',
        phone: '+91 98765 43210'
      },
      call_id: `call_dibai_${Date.now()}`,
      timestamp: new Date().toISOString(),
      agent: {
        id: this.currentAgent.id,
        name: this.currentAgent.name
      },
      customer_interest: 'Silk Saree & Gents Suit Collection',
      n8n_action: 'send_whatsapp_catalog_and_coupon',
      transcript: this.transcripts
    };
  }
}

export const callAgentManager = new CallAgentManager();
