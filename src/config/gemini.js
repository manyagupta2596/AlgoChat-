

// import{
//   GoogleGenerativeAI,
//   HarmCategory,
//   HarmBlockThreshold,
// }from "@google/generative-ai"
// const MODEL_NAME="gemini-1.0-pro";
// const API_KEY="AIzaSyB7jmLU7kjoUUeKEFq85YpQOYndrOD_m-k";
// async function runChat(prompt){
//   const genAI=new GoogleGenerativeAI(API_KEY);
//   const model=genAI.getGenerativeModel({model:MODEL_NAME});
//   const generationConfig={
//     temperature:0.9,
//     topK:1,
//     topP:1,
//     maxOutputTokens:2048,
//   };
//   const safetySettings=[
//     {
//       category:HarmCategory.HARM_CATEGORY_HARASSMENT,
//       threshold:HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//      {
//       category:HarmCategory.HARM_CATEGORY_HATE_SPEECH,
//       threshold:HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//      {
//       category:HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
//       threshold:HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },
//      {
//       category:HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
//       threshold:HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
//     },

//   ];
//   const chat=await model.startChat({
//     generationConfig,
//     safetySettings,
//     history:[

//     ],
//   });
//   const result=await chat.sendMessage(prompt);
//   const response=result.response;
//   console.log(response.text());

// }
// export default runChat;
// Required dependencies:
// npm install @google/genai mime

import { GoogleGenAI } from '@google/genai';

const apiKey = 'AIzaSyAz9PgrApKGEkvVL4mbmylLwwtRsrnEcz0';

const genAI = new GoogleGenAI({ apiKey });

export const runChat = async (prompt) => {
  try {
    const model = 'models/gemini-2.5-pro';

    const tools = [
      {
        googleSearch: {},
      },
    ];

    const config = {
      thinkingConfig: {
        thinkingBudget: -1,
      },
      tools,
    };

    const contents = [
      {
        role: 'user',
        parts: [{ text: prompt }],
      },
    ];

    const response = await genAI.models.generateContentStream({
      model,
      contents,
      config,
    });

    let fullResponse = '';

    for await (const chunk of response) {
      if (chunk.text) {
        fullResponse += chunk.text;
        console.log(chunk.text);
      }
    }

    return fullResponse; 

  } catch (error) {
    console.error('❌ Error in runChat:', error.message || error);
    return null;
  }
};

