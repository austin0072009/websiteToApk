import { GoogleGenAI, Type } from "@google/genai";
import { AppConfig, BuildResponse, GeneratedFile } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateAndroidSource = async (config: AppConfig): Promise<BuildResponse> => {
  const model = "gemini-2.5-flash";

  const domainListString = config.domains.map(d => `"${d}"`).join(', ');

  const prompt = `
    You are an expert Android Developer using Kotlin.
    I need you to generate the essential source code for a "WebView" app with specific failover logic.
    
    **App Details:**
    - App Name: ${config.appName}
    - Package Name: ${config.packageName}
    - Domains (Priority Order): [${domainListString}]

    **Core Requirement:**
    - The app must try to load the first domain in the list.
    - If the WebView encounters a load error (Connection Reset, DNS issues, etc.) or an HTTP error (404, 500, etc.), it must automatically attempt to load the NEXT domain in the list.
    - This must be implemented using a custom \`WebViewClient\`.
    - It should cycle through until a working domain is found or show a native error screen if all fail.
    - Enable JavaScript.

    **Output Format:**
    Return a JSON object containing the files needed.
    The response structure must match this schema:
    {
      "files": [
        { "filename": "MainActivity.kt", "language": "kotlin", "content": "..." },
        { "filename": "AndroidManifest.xml", "language": "xml", "content": "..." },
        { "filename": "build.gradle.kts", "language": "gradle", "content": "..." }
      ],
      "instructions": "Brief instructions on how to use these files."
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            files: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  filename: { type: Type.STRING },
                  language: { type: Type.STRING },
                  content: { type: Type.STRING },
                }
              }
            },
            instructions: { type: Type.STRING }
          }
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");

    return JSON.parse(text) as BuildResponse;
  } catch (error) {
    console.error("Gemini generation error:", error);
    throw new Error("Failed to generate code. Please try again.");
  }
};
