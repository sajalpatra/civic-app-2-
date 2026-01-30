export type GeminiIssueVerdict = {
  approved: boolean;
  category: string;
  confidence: number;
  reason: string;
};

type VerifyParams = {
  imageDataUri: string;
  allowedCategories: string[];
  userDescription?: string;
};

function parseDataUri(dataUri: string): { mimeType: string; base64: string } {
  if (!dataUri.startsWith("data:")) {
    throw new Error("Expected data URI (data:...) for image");
  }

  const match = /^data:([^;]+);base64,(.*)$/s.exec(dataUri);
  if (!match) {
    throw new Error("Invalid data URI format");
  }

  return { mimeType: match[1], base64: match[2] };
}

function extractJsonObject(text: string): string {
  const first = text.indexOf("{");
  const last = text.lastIndexOf("}");
  if (first === -1 || last === -1 || last <= first) return text;
  return text.slice(first, last + 1);
}

export async function verifyIssueWithGemini(
  params: VerifyParams
): Promise<GeminiIssueVerdict> {
  const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Missing EXPO_PUBLIC_GEMINI_API_KEY. Add it to your environment."
    );
  }

  const timeoutMsRaw = process.env.EXPO_PUBLIC_GEMINI_TIMEOUT_MS;
  const timeoutMs = timeoutMsRaw ? Number(timeoutMsRaw) : 30000;

  const apiVersion = (
    process.env.EXPO_PUBLIC_GEMINI_API_VERSION || "v1"
  ).trim();
  const modelRaw = (
    process.env.EXPO_PUBLIC_GEMINI_MODEL || "gemini-2.0-flash"
  ).trim();
  const modelPath = modelRaw.startsWith("models/")
    ? modelRaw
    : `models/${modelRaw}`;

  const { mimeType, base64 } = parseDataUri(params.imageDataUri);
  const allowed = params.allowedCategories.length
    ? params.allowedCategories
    : ["Other"];

  const prompt =
    "You are an AI validator for a civic issue reporting app. " +
    "Given ONE image (a user photo), decide if it shows a real civic issue that should be reported. " +
    "If yes, choose the best category from the allowed list. " +
    "If no, set approved=false. " +
    "Return ONLY valid JSON (no markdown, no extra text) with keys: " +
    "approved (boolean), category (string), confidence (number 0..1), reason (string). " +
    `Allowed categories: ${JSON.stringify(allowed)}. ` +
    (params.userDescription
      ? `User description: ${JSON.stringify(params.userDescription)}.`
      : "");

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const url =
      `https://generativelanguage.googleapis.com/${apiVersion}/${modelPath}:generateContent?key=` +
      encodeURIComponent(apiKey);

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              { text: prompt },
              {
                inline_data: {
                  mime_type: mimeType,
                  data: base64,
                },
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.2,
          maxOutputTokens: 256,
        },
      }),
      signal: controller.signal,
    });

    const json = await res.json();

    if (!res.ok) {
      const message =
        (json && (json.error?.message || json.message)) ||
        `Gemini API error (${res.status})`;
      throw new Error(message);
    }

    const text: string | undefined =
      json?.candidates?.[0]?.content?.parts?.[0]?.text ||
      json?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join("\n");

    if (!text) {
      throw new Error("Gemini returned no text");
    }

    const rawJson = extractJsonObject(text);
    const parsed = JSON.parse(rawJson);

    const approved = Boolean(parsed.approved);
    const confidence =
      typeof parsed.confidence === "number" ? parsed.confidence : 0;
    const reason = typeof parsed.reason === "string" ? parsed.reason : "";

    let category = typeof parsed.category === "string" ? parsed.category : "";
    if (!allowed.includes(category)) {
      category = allowed.includes("Other")
        ? "Other"
        : allowed.includes("General")
        ? "General"
        : allowed[0];
    }

    return {
      approved,
      category,
      confidence: Math.max(0, Math.min(1, confidence)),
      reason,
    };
  } catch (err: any) {
    if (err?.name === "AbortError") {
      throw new Error(
        "AI verification timed out. Please check your internet and try again."
      );
    }

    throw err;
  } finally {
    clearTimeout(timeout);
  }
}
