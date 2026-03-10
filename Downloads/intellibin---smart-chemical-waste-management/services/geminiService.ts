
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, Chemical } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeAndSortChemical = async (
  newChemical: string,
  currentContents: Chemical[]
): Promise<AnalysisResult> => {
  const existingNames = currentContents.map(c => c.name).join(", ");
  
  const prompt = `Act as a professional chemical waste management expert for a smart bin with 5 compartments: 
  A (Acids), B (Bases), C (Flammables/Solvents), D (Oxidizers), E (General/Toxic).
  
  The user is adding: "${newChemical}".
  The bin already contains: [${existingNames}].
  
  1. Determine the safety of adding this.
  2. Categorize the chemical (e.g., Inorganic Acid, Halogenated Solvent).
  3. Assign it to the correct compartment (A, B, C, D, or E).
  
  Provide a concise reason and safety precaution.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            safety: {
              type: Type.STRING,
              description: "SAFE, WARNING, or HAZARDOUS",
            },
            category: {
              type: Type.STRING,
              description: "The chemical class (e.g. Acid, Base, Flammable).",
            },
            compartment: {
              type: Type.STRING,
              description: "The compartment letter (A, B, C, D, or E).",
            },
            reason: {
              type: Type.STRING,
              description: "Reasoning for the sorting and safety.",
            },
            precaution: {
              type: Type.STRING,
              description: "Safety advice.",
            },
          },
          required: ["safety", "category", "compartment", "reason"],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");
    return {
      safety: result.safety || 'WARNING',
      category: result.category || 'Uncategorized',
      compartment: result.compartment || 'E',
      reason: result.reason || 'Safety data unavailable.',
      precaution: result.precaution || 'Consult MSDS before disposal.'
    };
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      safety: 'WARNING',
      category: 'Unknown',
      compartment: 'E',
      reason: 'System error during sorting analysis.',
      precaution: 'Proceed with extreme caution.'
    };
  }
};
