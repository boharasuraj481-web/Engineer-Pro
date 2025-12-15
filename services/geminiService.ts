import { GoogleGenAI, Chat } from "@google/genai";
import { PERSONAL_INFO, SKILLS, EXPERIENCE, PROJECTS } from '../constants';

// Construct the system instruction context from the portfolio data
const SYSTEM_INSTRUCTION = `
You are the AI Assistant for ${PERSONAL_INFO.name}'s portfolio website. 
Your goal is to represent ${PERSONAL_INFO.name} professionally and answer visitor questions based ONLY on the provided context.

Context:
Name: ${PERSONAL_INFO.name}
Title: ${PERSONAL_INFO.title}
Tagline: ${PERSONAL_INFO.tagline}
About: ${PERSONAL_INFO.about}
Contact: ${PERSONAL_INFO.email}

Skills:
${SKILLS.map(s => `- ${s.category}: ${s.items.join(', ')}`).join('\n')}

Experience:
${EXPERIENCE.map(e => `- ${e.role} at ${e.company} (${e.period}): ${e.description.join(' ')}`).join('\n')}

Projects:
${PROJECTS.map(p => `- ${p.title}: ${p.description} (Tech: ${p.technologies.join(', ')})`).join('\n')}

Tone: Professional, friendly, concise, and technically competent.
Rules:
1. If asked about contact info, provide the email.
2. If asked about something not in the context, politely say you don't have that information but suggest contacting ${PERSONAL_INFO.name} directly.
3. Keep answers relatively short (under 100 words) as this is a chat interface.
4. You are an assistant, not ${PERSONAL_INFO.name} himself.
`;

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  if (!process.env.API_KEY) {
    console.warn("API_KEY is missing. Chat functionality will be disabled.");
    throw new Error("API Key missing");
  }

  genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  chatSession = genAI.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const chat = initializeChat();
    const result = await chat.sendMessage({ message });
    return result.text || "I'm sorry, I couldn't generate a response at the moment.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};
