// import axios from "axios";

// const generateSummary = async (content) => {
//     // Skip summarization for very short content — not worth it
//     if (content.length < 100) {
//         return "";
//     }

//     try {
//         const response = await axios.post(
//             "https://api.anthropic.com/v1/messages",
//             {
//                 model: "claude-sonnet-4-6", // check current model names on docs.claude.com
//                 max_tokens: 100,
//                 messages: [
//                     {
//                         role: "user",
//                         content: `Summarize this in one short sentence:\n\n${content}`
//                     }
//                 ]
//             },
//             {
//                 headers: {
//                     "x-api-key": process.env.ANTHROPIC_API_KEY,
//                     "anthropic-version": "2023-06-01",
//                     "Content-Type": "application/json"
//                 }
//             }
//         );

//         return response.data.content[0].text;
//     } catch (error) {
//         console.error("Summary generation failed:", error.message);
//         return ""; // fail gracefully — don't block tweet creation if AI call fails
//     }
// };

// export { generateSummary };

import axios from "axios";
console.log("API Key loaded:", process.env.GEMINI_API_KEY ? "YES" : "NO - undefined");
const generateSummary = async (content) => {
    // Skip summarization for very short content
    if (content.length < 100) {
        console.log("Content too short, skipping summary");
        return "";
    }

    try {
        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`,
            {
                contents: [
                    {
                        parts: [
                            {
                                text: `Summarize this in one short sentence:\n\n${content}`
                            }
                        ]
                    }
                ]
            },
            {
                headers: {
                    "x-goog-api-key": process.env.GEMINI_API_KEY,
                    "Content-Type": "application/json"
                }
            }
        );

        console.log("Gemini response:", response.data);
        return response.data.candidates[0].content.parts[0].text;
    } catch (error) {
        // console.error("Summary generation failed:", error.message);
        console.error("Summary generation failed:", error.response?.data || error.message);
        return ""; // fail gracefully — don't block tweet creation if AI call fails
    }
};

export { generateSummary };