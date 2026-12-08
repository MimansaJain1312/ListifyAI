// ─── Anthropic API Helper ────────────────────────────────────
//
// Running locally:
//   1. Get a key from https://console.anthropic.com
//   2. Create a .env file in the project root with:
//      VITE_ANTHROPIC_API_KEY=sk-ant-xxxxxxxx
//
const callClaude = async (prompt) => {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;

  const headers = {
    "Content-Type": "application/json",
    "anthropic-version": "2023-06-01",
    "anthropic-dangerous-direct-browser-access": "true",
  };
  if (apiKey) headers["x-api-key"] = apiKey;

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers,
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data = await res.json();
  return data.content[0].text;
};

// Called when seller uploads a new product via voice note
export const generateListing = async (description) => {
  const raw = await callClaude(`
You are an AI agent for Listify AI — a universal e-commerce multi-platform listing & marketing platform.
A seller described their product by voice note or text.

Product details: "${description}"

Return ONLY valid JSON (no markdown, no backticks, no explanation):
{
  "title": "Product title under 65 characters",
  "price": price_in_INR_as_number,
  "category": "one of: Electronics | Apparel & Fashion | Home & Kitchen | Gadgets | Beauty | Books",
  "heritage": ["Amazon Eligible", "Flipkart Compliant"],
  "tags": ["tag1","tag2","tag3","tag4","tag5"],
  "description": "80-100 word rich product specification and description",
  "storySnippet": "60-80 word brand value snippet in third person",
  "instagram": {
    "caption": "Instagram caption with hashtags, feature-first",
    "angle": "one-line photography or content angle suggestion"
  },
  "whatsapp": "WhatsApp catalog message with emoji, product details, and call to action",
  "qa": [
    {"q": "buyer question 1", "a": "seller answer 1"},
    {"q": "buyer question 2", "a": "seller answer 2"},
    {"q": "buyer question 3", "a": "seller answer 3"},
    {"q": "buyer question 4", "a": "seller answer 4"},
    {"q": "buyer question 5", "a": "seller answer 5"}
  ],
  "angles": [
    "Marketing angle 1 with emoji",
    "Marketing angle 2 with emoji",
    "Marketing angle 3 with emoji",
    "Marketing angle 4 with emoji"
  ]
}
`);
  try {
    return JSON.parse(raw.replace(/```json|```/g, "").trim());
  } catch {
    return null;
  }
};

// Called during seller onboarding to build profile from description
export const generateProfile = async (description) => {
  const raw = await callClaude(`
You are an AI agent for Listify AI.
A seller introduced their store and products.

Store introduction: "${description}"

Return ONLY valid JSON (no markdown):
{
  "bio": "2-3 sentence store bio in first person, professional and clear",
  "craft": "Store Industry (e.g. Consumer Electronics & Audio, Sustainable Apparel, Home Decor)",
  "location": "City, State",
  "heritage": ["Amazon Partner", "ISO Certified", "Flipkart Assured"],
  "story": "3-4 sentence brand story in third person, polished and professional"
}
`);
  try {
    return JSON.parse(raw.replace(/```json|```/g, "").trim());
  } catch {
    return null;
  }
};
