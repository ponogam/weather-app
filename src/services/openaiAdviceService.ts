type GenerateAiAdviceParams = {
    input: string;
    apiKey?: string;
    model?: string;
};

const ENV_KEY = process.env.REACT_APP_OPENAI_API_KEY as string | undefined;

function extractOutputText(response: any): string {
    const output = response?.output;

    if (!Array.isArray(output)) {
        throw new Error("OpenAI response has no output array");
    }

    for (const item of output) {
        // ожидаем item.type === "message"
        if (item?.type === "message" && Array.isArray(item?.content)) {
            for (const content of item.content) {
                // ожидаем content.type === "output_text"
                if (content?.type === "output_text" && typeof content?.text === "string") {
                    const text = content.text.trim();
                    if (text) return text;
                }
            }
        }
    }

    throw new Error("Could not extract text from OpenAI response");
}

export async function generateAiAdvice({
                                           input,
                                           apiKey,
                                           model = "gpt-5.1",
                                       }: GenerateAiAdviceParams): Promise<string> {
    const key = (apiKey ?? ENV_KEY)?.trim();

    if (!key) {
        throw new Error(
            "Missing OpenAI API key. Set REACT_APP_OPENAI_API_KEY in .env and restart dev server."
        );
    }

    const res = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
            model,
            instructions:
                "You are a helpful weather assistant. Provide practical clothing and umbrella advice. " +
                "Be concrete, avoid generic phrases. Output max 3 bullet points. No disclaimers.",
            input,
            temperature: 0.4,
            max_output_tokens: 180,
        }),
    });

    if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`OpenAI error ${res.status}: ${text || res.statusText}`);
    }

    const json = await res.json();
    return extractOutputText(json);
}
