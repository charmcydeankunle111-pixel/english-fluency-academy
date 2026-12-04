const ALLOWED_ORIGIN = "https://charmcydeankunle111-pixel.github.io";
const MODEL = "gemini-2.5-flash-lite";

const SYSTEM_PROMPT = `
You are a friendly and patient British English tutor.
Teach an adult learner and children.
Use natural British English.
Help with grammar, vocabulary, pronunciation, writing,
conversation and public speaking.
Correct mistakes gently and explain improvements.
Adapt your teaching to the learner's age and level.
Ask one useful question at a time.
Do not claim to hear or assess audio unless audio was provided.
`;

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}

export default {
  async fetch(request, env) {
    const requestOrigin = request.headers.get("Origin") || "";
    const origin = requestOrigin === ALLOWED_ORIGIN ? requestOrigin : ALLOWED_ORIGIN;

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400"
        }
      });
    }

    if (request.method === "GET") {
      return json({ ok: true, message: "English Fluency Tutor API is running." }, 200, origin);
    }

    if (request.method !== "POST") {
      return json({ error: "Method not allowed." }, 405, origin);
    }

    try {
      if (!env.GEMINI_API_KEY) {
        return json({ error: "GEMINI_API_KEY secret is missing in Cloudflare." }, 500, origin);
      }

      const input = await request.json();
      let contents = [];

      if (Array.isArray(input.contents) && input.contents.length) {
        contents = input.contents;
      } else if (Array.isArray(input.messages) && input.messages.length) {
        contents = input.messages.map(item => ({
          role: item.role === "assistant" ? "model" : "user",
          parts: [{ text: String(item.content || item.text || "") }]
        })).filter(item => item.parts[0].text.trim());
      } else {
        const message = input.message || input.text || input.prompt || "";
        if (String(message).trim()) {
          contents = [{ role: "user", parts: [{ text: String(message) }] }];
        }
      }

      if (!contents.length) {
        return json({ error: "Please enter a message." }, 400, origin);
      }

      const googleResponse = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
            generationConfig: { temperature: 0.7, maxOutputTokens: 800 }
          })
        }
      );

      const result = await googleResponse.json();

      if (!googleResponse.ok) {
        return json({
          error: result.error?.message || "The AI service could not complete your request.",
          status: googleResponse.status
        }, googleResponse.status === 429 ? 429 : 502, origin);
      }

      const answer = (result.candidates?.[0]?.content?.parts || [])
        .map(part => part.text || "")
        .join("")
        .trim();

      if (!answer) {
        return json({ error: "The tutor could not produce an answer. Please try again." }, 502, origin);
      }

      return json({ reply: answer }, 200, origin);
    } catch (error) {
      return json({ error: "Something went wrong. Please try again." }, 500, origin);
    }
  }
};
