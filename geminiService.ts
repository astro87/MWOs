
import { GoogleGenAI, Type } from "@google/genai";
import { JourneyIntent } from "./types";

// Initialize GoogleGenAI with the API key directly from process.env.API_KEY as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geocodeLocation = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Search Query: "${query}". Find the most likely geographical coordinates (latitude and longitude) for this location. Also provide the full formatted address or name of the place.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            lat: { type: Type.NUMBER },
            lng: { type: Type.NUMBER },
            name: { type: Type.STRING }
          },
          required: ["lat", "lng", "name"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Geocoding error:", error);
    return null;
  }
};

export const getGeminiMatchingInsight = async (intent: JourneyIntent, existingIntents: JourneyIntent[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User Intent: ${intent.destination}, Vibe: ${intent.vibe}, Travel Mode: ${intent.travelMode}. 
      Other Intents: ${JSON.stringify(existingIntents)}. 
      Group these travelers into a 'Pod'. Suggest a cool name for the pod and explain why they fit together based on destination, vibe, and travel mode.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            podName: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            vibeScore: { type: Type.NUMBER }
          },
          required: ["podName", "reasoning", "vibeScore"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini matching error:", error);
    return { podName: "The Random Wanderers", reasoning: "A general group for travelers.", vibeScore: 50 };
  }
};

export const getSectorIntel = async (lat: number, lng: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User coordinates: Lat ${lat}, Lng ${lng}. 
      1. Identify the specific neighborhood or district (Sector Name).
      2. Identify the city and country.
      3. Describe the 'Vibe' of this location for a traveler (e.g., 'Bustling Tech Hub', 'Quiet Residential', 'Historical Center').
      4. Rate the general traveler safety level as 'high', 'medium', or 'monitored'.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sectorName: { type: Type.STRING },
            city: { type: Type.STRING },
            country: { type: Type.STRING },
            vibe: { type: Type.STRING },
            safetyLevel: { type: Type.STRING, enum: ['high', 'medium', 'monitored'] }
          },
          required: ["sectorName", "city", "country", "vibe", "safetyLevel"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    return {
      sectorName: "Unknown Sector",
      city: "Global Hub",
      country: "Earth",
      vibe: "Scanning...",
      safetyLevel: "monitored"
    };
  }
};

export const getLocalDiscovery = async (lat: number, lng: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The user is at coordinates: Latitude ${lat}, Longitude ${lng}. 
      1. Determine the country name.
      2. Suggest 3 trending travel categories for this specific country (e.g., 'Coastal Hiking', 'Urban Tech Hubs', 'Wine Country').
      3. Suggest 3 specific popular landmarks/hubs in this country that travelers are looking for.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            country: { type: Type.STRING },
            trendingCategories: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            landmarkHubs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  vibe: { type: Type.STRING }
                },
                required: ["name", "vibe"]
              }
            }
          },
          required: ["country", "trendingCategories", "landmarkHubs"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    return { 
      country: "Global Frontier", 
      trendingCategories: ["Backpacking", "Digital Nomad Hubs", "Solo Adventure"],
      landmarkHubs: [
        { name: "Central Station", vibe: "Efficient" },
        { name: "City Plaza", vibe: "Social" },
        { name: "Old Quarter", vibe: "Cultural" }
      ]
    };
  }
};

export const getMeetupPointSuggestion = async (user1Name: string, user2Name: string, destination: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Traveler A: ${user1Name}, Traveler B: ${user2Name}. Shared Destination: ${destination}. 
      Suggest a specific, famous, or logical 'Tactical Rendezvous Point' (e.g., a specific gate at a station, a landmark, or a coffee shop). 
      Provide a brief tactical reason why this is a good meeting spot.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            landmark: { type: Type.STRING, description: "The specific name of the meeting place." },
            tacticalReason: { type: Type.STRING, description: "Why this spot is safe/efficient for meeting." },
            estimatedSyncTime: { type: Type.STRING, description: "A relative time frame for the meetup." }
          },
          required: ["landmark", "tacticalReason", "estimatedSyncTime"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    return { 
      landmark: "Central Hub Fountain", 
      tacticalReason: "High visibility and easy to spot from all directions.",
      estimatedSyncTime: "0.5h from now"
    };
  }
};

export const getMissionIntel = async (destination: string, vibe: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a 'Tactical Mission Brief' for a traveler going to ${destination} with a ${vibe} vibe. 
      Provide 3 short, punchy tactical tips (under 10 words each).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brief: { type: Type.STRING },
            tacticalTips: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["brief", "tacticalTips"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    return { 
      brief: "Mission parameters confirmed.", 
      tacticalTips: ["Check local transit", "Pack light", "Stay aware"] 
    };
  }
};

export const getPodStrategistAdvice = async (podName: string, destination: string, membersCount: number) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are the 'Pod Strategist' for a travel group called "${podName}" heading to ${destination}. There are ${membersCount} members. 
      Provide one unique icebreaker and one tactical logistic suggestion for the group.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            icebreaker: { type: Type.STRING },
            logisticTip: { type: Type.STRING }
          },
          required: ["icebreaker", "logisticTip"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    return { icebreaker: "Share your favorite travel snack!", logisticTip: "Double check your meeting time." };
  }
};

export const generateTravelBadge = async (destination: string, role: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `The user just finished a journey to ${destination} as a ${role}. Generate a unique, creative badge name and a short "flavor text" description.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            badgeName: { type: Type.STRING },
            description: { type: Type.STRING }
          },
          required: ["badgeName", "description"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    return { badgeName: "Journeyman", description: "Completed another successful trip." };
  }
};
