export type GroqIssueVerdict = {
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
  // Remove markdown code blocks if present
  let cleaned = text.replace(/```json\s*/g, "").replace(/```\s*/g, "");

  // Find JSON object boundaries
  const first = cleaned.indexOf("{");
  const last = cleaned.lastIndexOf("}");

  if (first === -1 || last === -1 || last <= first) {
    // No valid JSON found, return original
    return cleaned;
  }

  let extracted = cleaned.slice(first, last + 1);

  // Check if JSON is valid and complete
  try {
    JSON.parse(extracted);
    return extracted;
  } catch (e) {
    // If parsing fails, try to fix common issues
    // Check if it's missing closing brace
    if (!extracted.trim().endsWith("}")) {
      extracted = extracted + "}";
    }

    // Try parsing again
    try {
      JSON.parse(extracted);
      return extracted;
    } catch (e2) {
      // Return as-is and let caller handle the error
      return extracted;
    }
  }
}

export async function verifyIssueWithGroq(
  params: VerifyParams
): Promise<GroqIssueVerdict> {
  const apiKey = process.env.EXPO_PUBLIC_GROQ_API_KEY;
  if (!apiKey) {
    throw new Error(
      "Missing EXPO_PUBLIC_GROQ_API_KEY. Add it to your environment."
    );
  }

  const timeoutMsRaw = process.env.EXPO_PUBLIC_GROQ_TIMEOUT_MS;
  const timeoutMs = timeoutMsRaw ? Number(timeoutMsRaw) : 30000;

  // Use llama-3.2-vision models for image analysis
  const model = (
    process.env.EXPO_PUBLIC_GROQ_MODEL || "llama-3.2-11b-vision-preview"
  ).trim();

  // Warn if using non-vision model
  if (!model.includes("vision")) {
    console.warn(
      "⚠️ GROQ MODEL WARNING: Current model '" +
        model +
        "' may not support vision. " +
        "Please use 'llama-3.2-11b-vision-preview' or 'llama-3.2-90b-vision-preview'. " +
        "Update .env and restart with: npx expo start -c"
    );
  }

  const { mimeType, base64 } = parseDataUri(params.imageDataUri);
  const allowed = params.allowedCategories.length
    ? params.allowedCategories
    : ["Other"];

  const hasDescription =
    params.userDescription && params.userDescription.trim().length > 0;

  const prompt =
    "You are an AI validator for a civic issue reporting app. " +
    "Your job is to verify that the image shows a REAL civic issue and matches the user's description.\n\n" +
    "CRITICAL RULES:\n" +
    "1. The image MUST show a clear civic issue (pothole, broken light, garbage, etc.)\n" +
    "2. The image content MUST match what the user described\n" +
    "3. If the image and description don't match, set approved=false\n" +
    "4. If no civic issue is visible, set approved=false\n\n" +
    (hasDescription
      ? `USER'S DESCRIPTION: "${params.userDescription}"\n\n` +
        "Verification steps:\n" +
        "- Does the image show what the user described?\n" +
        "- Is it a legitimate civic issue?\n" +
        "- Does it match one of the allowed categories?\n\n"
      : "No description provided. Verify the image shows a clear civic issue.\n\n") +
    `ALLOWED CATEGORIES: ${JSON.stringify(allowed)}\n\n` +
    "Category hints:\n" +
    "- Potholes: damaged roads, cracks, holes in pavement\n" +
    "- Streetlights: broken/dim lights, electrical issues\n" +
    "- Waste Management: garbage, litter, overflowing bins\n" +
    "- Water Issues: leaks, flooding, drainage problems\n" +
    "- Traffic Signals: broken lights, missing signs\n" +
    "- Public Safety: hazards, unsafe conditions\n" +
    "- Parks & Recreation: damaged facilities, graffiti\n" +
    "- Noise Complaints: construction, loud disturbances\n\n" +
    "Return ONLY valid JSON with these keys:\n" +
    "- approved (boolean): true only if image matches description AND shows real civic issue\n" +
    "- category (string): best matching category from allowed list\n" +
    "- confidence (number 0-1): how confident you are in the match\n" +
    "- reason (string): explain why approved/rejected, mention if description mismatches image\n\n" +
    'Example 1 (match): {"approved":true,"category":"Potholes","confidence":0.9,"reason":"Image clearly shows large pothole matching user description"}\n' +
    'Example 2 (mismatch): {"approved":false,"category":"","confidence":0.1,"reason":"User described streetlight but image shows garbage - description does not match image"}';

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const url = "https://api.groq.com/openai/v1/chat/completions";

    console.log("🔍 Groq API call with model:", model);

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: prompt,
              },
              {
                type: "image_url",
                image_url: {
                  url: params.imageDataUri,
                },
              },
            ],
          },
        ],
        model: model,
        temperature: 0.2,
        max_tokens: 512,
        top_p: 1,
        stream: false,
      }),
      signal: controller.signal,
    });

    const json = await res.json();

    console.log("🔍 Groq API response status:", res.status);
    console.log("🔍 Groq API response:", JSON.stringify(json, null, 2));

    if (!res.ok) {
      const message =
        (json && (json.error?.message || json.message)) ||
        `Groq API error (${res.status})`;
      throw new Error(message);
    }

    const text: string | undefined = json?.choices?.[0]?.message?.content;

    if (!text) {
      console.error(
        "❌ Groq returned no text. Full response:",
        JSON.stringify(json, null, 2)
      );
      throw new Error(
        "Groq returned no text. The model may not support vision or the image format is unsupported."
      );
    }

    console.log("🔍 Groq raw response text:", text);

    const rawJson = extractJsonObject(text);
    console.log("🔍 Extracted JSON:", rawJson);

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
