import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "sk-your-shiki-api-key",
  baseURL: process.env.OPENAI_BASE_URL || "http://156.238.251.242:3000/v1",
});

const response = await client.chat.completions.create({
  model: process.env.OPENAI_MODEL || "gpt-4o-mini",
  messages: [
    { role: "system", content: "You are a helpful assistant." },
    { role: "user", content: "Say hello in one sentence." },
  ],
});

console.log(response.choices[0].message.content);
