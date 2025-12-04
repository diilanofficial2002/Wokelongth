import OpenAI from 'openai';

const API_KEY = import.meta.env.VITE_TYPHOON_API_KEY;

// Initialize the OpenAI client with OpenTyphoon base URL
// ⚠️ WARNING: dangerouslyAllowBrowser is enabled for development/demo purposes
// For production, consider using a backend API to protect your API key
const openai = new OpenAI({
    apiKey: API_KEY || 'dummy-key', // Provide dummy key to prevent initialization error
    baseURL: 'https://api.opentyphoon.ai/v1',
    dangerouslyAllowBrowser: true, // Enable browser usage (use backend proxy for production)
});

// Cache system to store previously used topics
const MAX_CACHE_SIZE = 50; // Keep last 50 topic pairs
let topicCache = [];

/**
 * Add a topic pair to the cache
 */
const addToCache = (topic) => {
    topicCache.push(`${topic.left} vs ${topic.right}`);
    if (topicCache.length > MAX_CACHE_SIZE) {
        topicCache.shift(); // Remove oldest
    }
};

/**
 * Generate a prompt with cache context to avoid repetition
 */
const buildPromptWithCache = () => {
    let basePrompt = "Generate a JSON object with 2 opposing concepts for the game Wavelength in ENGLISH basic words. Examples: 'Hot' vs 'Cold', 'Bad Movie' vs 'Good Movie', 'Useful' vs 'Useless'.";

    if (topicCache.length > 0) {
        const recentTopics = topicCache.slice(-10).join(', '); // Last 10
        basePrompt += `\n\n⚠️ AVOID these recently used topics: ${recentTopics}\n\nBe creative and generate something NEW and DIFFERENT.`;
    }

    basePrompt += '\n\nThe output strictly contains only JSON: { "left": "concept1", "right": "concept2" }.';
    return basePrompt;
};

/**
 * Clear the topic cache (useful for testing or reset)
 */
export const clearTopicCache = () => {
    topicCache = [];
    console.log("Topic cache cleared");
};

/**
 * Get current cache size (for debugging)
 */
export const getCacheSize = () => topicCache.length;

export const generateTopics = async () => {
    if (!API_KEY) {
        console.warn("No API Key found. Using fallback topics.");
        return getRandomFallbackTopic();
    }

    try {
        const response = await openai.chat.completions.create({
            model: "typhoon-v2.5-30b-a3b-instruct",
            messages: [
                {
                    role: "system",
                    content: "You are a creative game master for the board game Wavelength. Your job is to generate unique and diverse opposing concepts. Never repeat the same concepts."
                },
                {
                    role: "user",
                    content: buildPromptWithCache()
                }
            ],
            temperature: 1.0, // Increased from 0.9 for more randomness
            max_tokens: 100,

            // Anti-repetition parameters (based on Typhoon API docs)
            presence_penalty: 1.5,    // Penalize tokens that already appeared (range: -2.0 to 2.0)
            frequency_penalty: 1.5,   // Penalize tokens based on frequency (range: -2.0 to 2.0)
            repetition_penalty: 1.2,  // Penalize repeated tokens (range: 1.0 to 2.0, recommended: 1.05)

            response_format: { type: "json_object" }
        });

        const content = response.choices[0].message.content;
        const topics = JSON.parse(content);

        // Add to cache for future reference
        addToCache(topics);

        console.log(`✅ Generated new topics (${topicCache.length} in cache):`, topics);

        return topics;
    } catch (error) {
        console.error("Error fetching topics:", error.message);
        if (error.response) {
            console.error("API Response:", error.response.data);
        }
        return getRandomFallbackTopic();
    }
};

const getRandomFallbackTopic = () => {
    const fallbacks = [
        { left: "Hot", right: "Cold" },
        { left: "Rough", right: "Smooth" },
        { left: "Sad", right: "Happy" },
        { left: "Ugly", right: "Beautiful" },
        { left: "Cheap", right: "Expensive" },
        { left: "Overrated", right: "Underrated" },
        { left: "Guilty Pleasure", right: "Openly Love" },
        { left: "Talent", right: "Skill" },
        { left: "Worst Living Person", right: "Greatest Living Person" },
        { left: "Tastes Bad", right: "Tastes Good" }
    ];
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
};
