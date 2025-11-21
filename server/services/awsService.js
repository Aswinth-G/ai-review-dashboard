// server/services/awsService.js
import { ComprehendClient, DetectSentimentCommand } from "@aws-sdk/client-comprehend";
import dotenv from "dotenv";

dotenv.config();

// Create AWS Comprehend client
const client = new ComprehendClient({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

/**
 * Analyze sentiment of a text using AWS Comprehend v3
 * @param {string} text
 * @returns {Promise<Object>} Sentiment result
 */
export async function analyzeSentimentAWS(text) {
  try {
    const command = new DetectSentimentCommand({
      Text: text,
      LanguageCode: "en",
    });

    const response = await client.send(command);
    // Response contains: Sentiment, SentimentScore
    return response;
  } catch (error) {
    console.error("AWS Comprehend Error:", error);
    throw error;
  }
}
