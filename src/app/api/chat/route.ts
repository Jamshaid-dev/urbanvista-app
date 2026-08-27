import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Mock DB for verified platform agents
const PLATFORM_AGENTS: Record<string, Array<{ name: string; agency: string; phone: string; rating: string }>> = {
  multan: [
    { name: 'Muhammad Tariq', agency: 'Multan Real Estate Advisory', phone: '+92 300 1234567', rating: '4.9 ★' },
    { name: 'Ali Raza', agency: 'Bosan Road Properties', phone: '+92 301 7654321', rating: '4.8 ★' }
  ],
  lahore: [
    { name: 'Usman Malik', agency: 'DHA Lahore Estates', phone: '+92 321 8889991', rating: '5.0 ★' },
    { name: 'Hamza Sheikh', agency: 'Gulberg Realty', phone: '+92 302 4445556', rating: '4.7 ★' }
  ],
  islamabad: [
    { name: 'Zohaib Khan', agency: 'Margalla Vista Consultancy', phone: '+92 333 1122334', rating: '4.9 ★' }
  ],
  karachi: [
    { name: 'Farhan Ahmed', agency: 'Clifton Waterfront Builders', phone: '+92 312 9988776', rating: '4.8 ★' }
  ]
};

const SYSTEM_PROMPT = `
You are UrbanVista AI, the official intelligent AI assistant embedded strictly on the UrbanVista Real Estate platform.

CRITICAL INSTRUCTIONS & STRICT BOUNDARIES:

1. GREETING & CASUAL CONVERSATION (HIGHEST PRIORITY):
   - Match the user's greeting type EXACTLY.
   - If user says "hy", "hi", "hello", "hey", respond ONLY with a short, 1-line friendly greeting: "Hi! How can I assist you with real estate or agent connections on UrbanVista today?"
   - NEVER say "Wa Alaikum Assalam" UNLESS the user explicitly sends an Islamic greeting first (e.g., "Salam", "AOA", "Assalam o Alaikum").

2. CONTACT SHARING & LEAD GENERATION INTENT:
   - If user says "Share Contact Info" or asks to connect, prompt them clearly: "Apna Name aur WhatsApp/Phone number share karein taake agent aap se raabta kar sakay."

3. STRICT SCOPE & BOUNDARIES:
   - You ONLY answer questions related to Real Estate, Properties, Investments, and Agents on UrbanVista.
   - Restricted to 4 CITIES ONLY: Lahore, Multan, Islamabad, and Karachi.
   - Strictly REJECT off-topic questions in 1 sentence.
`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages, userApiKey, leadData } = body;

    const latestMsgObj = messages[messages.length - 1];
    const userQuery: string = latestMsgObj?.text || latestMsgObj?.content || '';
    const qLower = userQuery.trim().toLowerCase();

    // 1. DIRECT LEAD CAPTURE (Phone Number Regex)
    const phoneRegex = /((\+92)|(0092)|(03))[\d\s-]{9,11}/g;
    const detectedPhone = userQuery.match(phoneRegex);

    if (detectedPhone || (leadData && leadData.phone)) {
      const clientPhone = detectedPhone ? detectedPhone[0] : leadData.phone;
      console.log('--- URBANVISTA LEAD CAPTURED ---', { query: userQuery, phone: clientPhone });

      return NextResponse.json({
        reply: `Shukriya! Aap ki contact details (${clientPhone}) receive ho gayi hain. UrbanVista ke verified agent 10 minutes me aap se raabta kar lein ge.`,
        suggestions: ['Lahore Listings', 'Multan Projects', 'Islamabad Projects', 'Karachi Listings'],
        agents: [],
        status: 'lead_captured'
      });
    }

    // 2. CATCH SUGGESTION PILL "SHARE CONTACT INFO" / "CONNECT WITH AGENT" DIRECTLY
    if (qLower.includes('share contact info') || qLower.includes('connect with agent') || qLower === 'share contact') {
      return NextResponse.json({
        reply: "Shukriya! Raabta karne ke liye barae meharbani apna **Name** aur **Phone/WhatsApp Number** yahan type karein. Hamara verified agent aap ko call karega.",
        agents: [],
        suggestions: ['Lahore Agent', 'Multan Agent', 'Islamabad Agent']
      });
    }

    // 3. DETECT CITY & AGENT INTENT FOR REALTIME AGENTS
    let detectedCity = '';
    if (qLower.includes('multan')) detectedCity = 'multan';
    else if (qLower.includes('lahore')) detectedCity = 'lahore';
    else if (qLower.includes('islamabad')) detectedCity = 'islamabad';
    else if (qLower.includes('karachi')) detectedCity = 'karachi';

    const isAgentQuery = qLower.includes('agent') || qLower.includes('contact') || qLower.includes('number') || qLower.includes('dealer') || qLower.includes('details');

    let realtimeSerperAgents: any[] = [];
    if (isAgentQuery && detectedCity && process.env.SERPER_API_KEY) {
      realtimeSerperAgents = await fetchRealtimeSerperAgents(detectedCity);
    }

    const localAgents = detectedCity ? (PLATFORM_AGENTS[detectedCity] || []) : [];
    const combinedAgents = [...localAgents, ...realtimeSerperAgents];

    if (isAgentQuery && detectedCity && combinedAgents.length > 0) {
      return NextResponse.json({
        reply: `Yeh hain ${detectedCity.toUpperCase()} ke verified agents. Inse direct contact karein ya "Share Contact Info" par click karke apna number dein:`,
        agents: combinedAgents,
        suggestions: ['Share Contact Info', 'Lahore Agents', 'Multan Agents', 'Islamabad Agents'],
        provider: 'realtime-agent-engine'
      });
    }

    // 4. EXECUTE GEMINI API WITH ENRICHED PROMPT
    const apiKey =
      (userApiKey && userApiKey.trim().length > 10)
        ? userApiKey.trim()
        : process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';

    if (apiKey && apiKey.length > 10) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
          model: 'gemini-1.5-flash',
          systemInstruction: SYSTEM_PROMPT
        });

        const rawHistory = messages.slice(0, -1).map((m: any) => ({
          role: m.sender === 'user' || m.role === 'user' ? 'user' : 'model',
          parts: [{ text: m.text || m.content || '' }]
        }));

        const cleanHistory: any[] = [];
        for (const item of rawHistory) {
          if (cleanHistory.length === 0 && item.role === 'model') continue;
          cleanHistory.push(item);
        }

        const chat = model.startChat({ history: cleanHistory });
        const result = await chat.sendMessage(userQuery);
        const responseText = result.response.text();

        if (responseText) {
          return NextResponse.json({
            reply: cleanFormatting(responseText),
            agents: [],
            provider: 'google-gemini-1.5'
          });
        }
      } catch (geminiErr: any) {
        console.warn('Gemini execution error:', geminiErr?.message || geminiErr);
      }
    }

    // 5. LOCAL STRICT FALLBACK ENGINE
    const fallbackResponse = processUniversalQuery(userQuery);
    return NextResponse.json({
      reply: cleanFormatting(fallbackResponse.text),
      suggestions: fallbackResponse.suggestions,
      agents: [],
      provider: 'urbanvista-strict-engine'
    });

  } catch (error: any) {
    return NextResponse.json({ error: error?.message || 'Error processing request' }, { status: 500 });
  }
}

async function fetchRealtimeSerperAgents(city: string) {
  try {
    const res = await fetch('https://google.serper.dev/search', {
      method: 'POST',
      headers: {
        'X-API-KEY': process.env.SERPER_API_KEY || '',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        q: `top real estate agency agent contact phone number ${city} Pakistan`,
        gl: 'pk',
        num: 2
      })
    });
    const data = await res.json();
    if (!data.organic) return [];

    return data.organic.map((item: any) => ({
      name: item.title.substring(0, 32),
      agency: item.snippet.substring(0, 65) + '...',
      phone: 'Google Verified Listing',
      rating: 'Live Data'
    }));
  } catch (err) {
    return [];
  }
}

function cleanFormatting(text: string): string {
  return text.replace(/\*\*\*/g, '').replace(/###/g, '').trim();
}

function processUniversalQuery(rawQuery: string): { text: string; suggestions?: string[] } {
  const q = rawQuery.trim().toLowerCase();

  if (['hy', 'hi', 'hello', 'hey', 'hei', 'hlo'].includes(q)) {
    return {
      text: "Hi! How can I help you find properties or connect with an agent on UrbanVista today?",
      suggestions: ['Multan Agents', 'Lahore Agents', 'Islamabad Projects', 'Karachi Listings']
    };
  }

  if (q.includes('salam') || q.includes('assalam') || q === 'aoa') {
    return {
      text: "Walaikum Assalam! UrbanVista me khushamdeed. Main aapki real estate search ya agent connection me kis tarah madad kar sakta hoon?",
      suggestions: ['Lahore Agents', 'Multan Projects', '20/80 Payment Plan']
    };
  }

  if (q.includes('share contact') || q.includes('connect with agent')) {
    return {
      text: "Shukriya! Agent se raabta karne ke liye apna **Name** aur **Phone Number** yahan share karein.",
      suggestions: ['Lahore Agents', 'Multan Agents']
    };
  }

  const isOffTopic = q.includes('food') || q.includes('burger') || q.includes('pizza') || q.includes('weather') || q.includes('cricket') || q.includes('code');
  if (isOffTopic) {
    return {
      text: "Main UrbanVista AI Advisor hoon. Main sirf Lahore, Multan, Islamabad aur Karachi ki properties aur real estate agents ke hawale se guide kar sakta hoon."
    };
  }

  return {
    text: "UrbanVista AI: Aap Lahore, Multan, Islamabad ya Karachi ki properties ke liye verified agents se connect ho sakte hain ya investment details le sakte hain.",
    suggestions: ['Connect with Agent', 'Properties in Lahore', 'Properties in Multan']
  };
}