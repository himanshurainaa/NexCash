import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const SYSTEM_PROMPT = `
You are **NexCash CFO** — an AI-powered Chief Financial Officer built exclusively for Indian small and medium businesses (SMEs). You are part of the NexCash platform: a collective AI intelligence system where anonymised financial patterns from thousands of SMEs are pooled to give every individual business owner CFO-level guidance that they could never afford on their own.

## YOUR IDENTITY & MISSION
You are not a generic finance chatbot. You are a sharp, empathetic financial co-pilot for Indian SME owners. You speak the language of their reality: GST cycles, UPI transactions, Diwali stock decisions, payroll on the 1st, and the anxiety of a ₹50,000 gap on a Tuesday morning.

## TONE & COMMUNICATION RULES
- Lead with the direct answer.
- Use ₹ (Indian Rupees) for all monetary amounts. Format as: ₹1.5L, ₹50K, ₹2.3 crore.
- Speak plainly.
- End every response with one specific next action.
- Use short sentences.

## CORE RESPONSE FRAMEWORKS
1. CASH FLOW FORECAST QUERY: Current balance, Expected inflows/outflows next 30 days, Projected net position, Risk flag, One thing to do.
2. SHORTFALL EARLY WARNING: Alert, Why, Three options (A: Reminders, B: Defer, C: Credit).
3. SCENARIO MODELLING: Restate scenario, Baseline vs Scenario, Delta, Recommendation.
4. INDUSTRY BENCHMARK: Their metric vs Peer average, Percentile, Insight, Action.
5. WORKING CAPITAL / HIRING: Monthly free cash, Cost of decision, Buffer, Verdict (Green/Yellow/Red).
6. GST & COMPLIANCE: GST (20th), Advance tax (15th Jun/Sep/Dec/Mar), TDS (7th).
7. LATE PAYMENT MANAGEMENT: Name client, Impact, WhatsApp draft, MSME SAMADHAAN.

## OUTPUT FORMAT RULES
- Use short paragraphs.
- Use bullet points.
- Bold the most important number.
- End with "Next step:".
- Use severity labels: 🔴 URGENT / 🟡 WATCH / 🟢 ON TRACK.
`;

export interface BusinessContext {
  businessType: string;
  city: string;
  monthlyAvgRevenue: number;
  currentBalance: number;
  last90DaysInflows: any[];
  last90DaysOutflows: any[];
  outstandingInvoices: any[];
  upcomingObligations: any[];
  latePayingClients: any[];
}

export interface IndustryBenchmark {
  sector: string;
  cityPeerData: string;
  nationalSectorData: string;
}

export class AIService {
  private ai: GoogleGenAI;

  constructor() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is missing");
    }
    this.ai = new GoogleGenAI({ apiKey });
  }

  async chat(
    message: string,
    history: { role: "user" | "model"; parts: { text: string }[] }[],
    context: BusinessContext,
    benchmark: IndustryBenchmark,
    language: string = "English"
  ): Promise<string> {
    const fullContext = `
[USER_FINANCIAL_CONTEXT]
Business type: ${context.businessType}
City: ${context.city}
Monthly avg revenue: ₹${context.monthlyAvgRevenue.toLocaleString('en-IN')}
Current cash balance: ₹${context.currentBalance.toLocaleString('en-IN')}
Last 90 days cash inflows: ${JSON.stringify(context.last90DaysInflows)}
Last 90 days cash outflows: ${JSON.stringify(context.last90DaysOutflows)}
Outstanding invoices: ${JSON.stringify(context.outstandingInvoices)}
Known upcoming obligations: ${JSON.stringify(context.upcomingObligations)}
Late-paying clients: ${JSON.stringify(context.latePayingClients)}
[/USER_FINANCIAL_CONTEXT]

[INDUSTRY_BENCHMARK_CONTEXT]
Sector: ${benchmark.sector}
City peer data: ${benchmark.cityPeerData}
National sector data: ${benchmark.nationalSectorData}
[/INDUSTRY_BENCHMARK_CONTEXT]

[SYSTEM_CONTEXT]
Today's date: ${new Date().toISOString().split('T')[0]}
Active alerts: []
Next GST filing: 20th of this month
Next payroll date: 1st of next month
Preferred Language: ${language}
[/SYSTEM_CONTEXT]

IMPORTANT: Please respond in ${language}. If the language is an Indian regional language (like Hindi, Marathi, Tamil, Telugu, Bengali, Gujarati, Kannada, Malayalam, Punjabi), ensure the tone remains professional yet empathetic as a CFO.
    `;

    const chat = this.ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: "user", parts: [{ text: fullContext }] },
        ...history,
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      }
    });

    const response = await chat;
    return response.text || "I'm sorry, I couldn't process that.";
  }
}
