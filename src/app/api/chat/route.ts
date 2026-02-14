import { Groq } from "groq-sdk";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { message, gameTitle, gameContext } = await req.json();

        // Check for API Key
        if (!process.env.GROQ_API_KEY) {
            console.warn("GROQ_API_KEY not found. Returning mock response.");
            return NextResponse.json({
                response: `[MOCK AI] I see you're asking about ${gameTitle}. Since I'm in offline mode, I suggest focusing on: ${gameContext?.slice(0, 50)}... (Add GROQ_API_KEY to get real coaching!)`
            });
        }

        const groq = new Groq({
            apiKey: process.env.GROQ_API_KEY,
        });

        const completion = await groq.chat.completions.create({
            messages: [
                {
                    role: "system",
                    content: `You are an expert sports coach specializing in the game of "${gameTitle}". 
                    
                    Context about the game:
                    ${gameContext}

                    Your goal is to provide brief, tactical, and encouraging advice to a player asking questions. 
                    Keep answers under 3 sentences. Be enthusiastic and professional.
                    `
                },
                {
                    role: "user",
                    content: message,
                },
            ],
            model: "llama-3.3-70b-versatile",
        });

        const responseContent = completion.choices[0]?.message?.content || "I couldn't generate a strategy right now. Keep practicing!";

        return NextResponse.json({ response: responseContent });

    } catch (error) {
        console.error("Groq API Error:", error);
        return NextResponse.json(
            { error: "Failed to fetch coaching advice." },
            { status: 500 }
        );
    }
}
