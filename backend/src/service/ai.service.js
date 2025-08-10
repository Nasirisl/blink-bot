const  { GoogleGenAI } =   require("@google/genai");

const ai = new GoogleGenAI({});

async function generateResponse(chatHistory){
    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        // content:prompt,
         contents:chatHistory,
    }) 

    return response.text

}

module.exports = generateResponse