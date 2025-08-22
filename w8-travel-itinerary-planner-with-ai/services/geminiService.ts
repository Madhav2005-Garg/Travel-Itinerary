
import { GoogleGenAI, Type } from "@google/genai";
import type { ItineraryPlan } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    destination: { type: Type.STRING },
    duration: { type: Type.INTEGER },
    budget: { type: Type.STRING },
    days: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER },
          summary: { type: Type.STRING },
          activities: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                estimated_cost: { type: Type.STRING },
                location: {
                  type: Type.OBJECT,
                  properties: {
                    lat: { type: Type.NUMBER },
                    lng: { type: Type.NUMBER },
                  },
                  required: ['lat', 'lng'],
                },
              },
              required: ['name', 'description', 'estimated_cost', 'location'],
            },
          },
          dining: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                cuisine: { type: Type.STRING },
                price_range: { type: Type.STRING },
                location: {
                  type: Type.OBJECT,
                  properties: {
                    lat: { type: Type.NUMBER },
                    lng: { type: Type.NUMBER },
                  },
                  required: ['lat', 'lng'],
                },
              },
              required: ['name', 'cuisine', 'price_range', 'location'],
            },
          },
        },
        required: ['day', 'summary', 'activities', 'dining'],
      },
    },
  },
  required: ['destination', 'duration', 'budget', 'days'],
};

export const generateItinerary = async (destination: string, duration: string, budget: string): Promise<ItineraryPlan> => {
  const prompt = `
    Create a ${duration}-day travel itinerary for a trip to ${destination} with a total budget of approximately ${budget}.
    
    For each day:
    1.  Provide a short, engaging summary for the day's theme or focus.
    2.  List 2-3 attractions or activities. For each, provide a brief description, an estimated cost, and its precise latitude and longitude.
    3.  Suggest 2 dining options (e.g., one for lunch, one for dinner). For each, specify the cuisine type, a realistic price range, and its precise latitude and longitude.
    4.  IMPORTANT: Group attractions and restaurants geographically for each day to create an efficient schedule that minimizes travel time. Ensure the plan is logical and coherent.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
      },
    });

    const responseText = response.text.trim();
    const parsedJson = JSON.parse(responseText);
    
    // Basic validation to ensure the parsed object matches the expected structure
    if (!parsedJson || !Array.isArray(parsedJson.days)) {
        throw new Error("Invalid itinerary format received from AI.");
    }
    
    return parsedJson as ItineraryPlan;

  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw new Error("Failed to generate itinerary. The AI may be experiencing high traffic or the request could not be processed. Please try again later.");
  }
};
