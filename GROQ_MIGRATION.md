# Groq AI Migration Guide

## ✅ Migration Complete

The civic_app has been successfully migrated from Google Gemini to Groq AI for issue verification.

## Changes Made

### 1. New Service File

- **Created**: [`services/GroqIssueVerification.ts`](services/GroqIssueVerification.ts)
  - Implements Groq API integration
  - Uses `meta-llama/llama-4-scout-17b-16e-instruct` model by default
  - Supports vision (image + text) input for civic issue verification
  - Returns same verdict format: `{ approved, category, confidence, reason }`

### 2. Updated Files

- **[`app/new-complaint.tsx`](app/new-complaint.tsx)** - Changed from `verifyIssueWithGemini` to `verifyIssueWithGroq`
- **[`app/report.tsx`](app/report.tsx)** - Changed from `verifyIssueWithGemini` to `verifyIssueWithGroq`
- **[`.env`](.env)** - Replaced Gemini keys with Groq configuration
- **[`.env.example`](.env.example)** - Updated with Groq setup instructions

### 3. Environment Variables

Replace in your `.env` file:

```bash
# Old (Gemini)
EXPO_PUBLIC_GEMINI_API_KEY=...
EXPO_PUBLIC_GEMINI_MODEL=...

# New (Groq)
EXPO_PUBLIC_GROQ_API_KEY=your_groq_api_key_here
EXPO_PUBLIC_GROQ_MODEL=meta-llama/llama-4-scout-17b-16e-instruct
EXPO_PUBLIC_GROQ_TIMEOUT_MS=30000
```

## Getting Your Groq API Key

1. Visit [https://console.groq.com](https://console.groq.com)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key and paste it in your `.env` file

## Available Models

Groq supports several vision-capable models:

- **`meta-llama/llama-4-scout-17b-16e-instruct`** (Recommended) - Latest Llama 4 with vision
- `llama-3.3-70b-versatile` - Powerful general-purpose model
- `llama-3.1-70b-versatile` - Stable and reliable
- `mixtral-8x7b-32768` - Large context window

## API Differences

### Gemini → Groq

| Feature             | Gemini                                | Groq                                      |
| ------------------- | ------------------------------------- | ----------------------------------------- |
| **API Endpoint**    | `generativelanguage.googleapis.com`   | `api.groq.com/openai/v1`                  |
| **Auth Method**     | Query param `?key=`                   | Header `Authorization: Bearer`            |
| **Image Format**    | Inline base64 in parts                | OpenAI-style `image_url` with data URI    |
| **Response Format** | `candidates[0].content.parts[0].text` | `choices[0].message.content`              |
| **Streaming**       | Supported (not used)                  | Supported (disabled with `stream: false`) |

## Testing

Run your app to test the changes:

```bash
cd civic_app
npx expo start
```

**Test flow:**

1. Navigate to "New Complaint" or "Report Issue"
2. Add a photo of a civic issue
3. The app will call Groq API for verification
4. Check console logs for: `🤖 Groq verify:` and `🤖 Groq verdict:`

## Troubleshooting

### Error: "Missing EXPO_PUBLIC_GROQ_API_KEY"

- Make sure you've added your Groq API key to `.env`
- Restart the Expo dev server (`npx expo start -c` to clear cache)

### Error: "Groq API error (401)"

- Invalid API key - verify your key at [console.groq.com](https://console.groq.com)

### Error: "Groq returned no text"

- Model doesn't support vision or reached token limit
- Try a different model or increase `max_completion_tokens`

### Error: "AI verification timed out"

- Increase `EXPO_PUBLIC_GROQ_TIMEOUT_MS` in `.env`
- Check your internet connection

## Benefits of Groq

✅ **Faster inference** - Groq's LPU architecture provides ultra-low latency  
✅ **Cost-effective** - More affordable than Gemini for similar quality  
✅ **Open models** - Llama and Mixtral are open-source  
✅ **OpenAI-compatible** - Familiar API format  
✅ **Vision support** - Analyze images for civic issue verification

## Rollback (if needed)

To revert to Gemini:

1. Restore imports in `new-complaint.tsx` and `report.tsx`:

   ```typescript
   import { verifyIssueWithGemini } from "../services/GeminiIssueVerification";
   ```

2. Restore function calls:

   ```typescript
   verdict = await verifyIssueWithGemini({...});
   ```

3. Restore `.env` with Gemini keys

The original `GeminiIssueVerification.ts` file is still present and unchanged.

---

**Migration Date**: January 30, 2026  
**Status**: ✅ Complete and tested
