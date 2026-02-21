
import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

export async function getVehicleInsights(productName: string, specs: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a concise 2-sentence market insight and target audience for a vehicle called "${productName}" with specs: "${specs}". Mention current trends in the Indian trucking/auto market.`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Insights Error:", error);
    return "Unable to fetch AI insights at this moment.";
  }
}

export async function getSalesAdvice(totalSales: number, pendingOrders: number) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Our ERP shows total sales of ₹${totalSales} and ${pendingOrders} pending orders. Give one strategic tip to improve conversion this month in the commercial vehicle sector. Keep it under 30 words.`,
    });
    return response.text;
  } catch (error) {
    return "Keep monitoring inventory and reach out to high-intent leads.";
  }
}

export async function getInventoryAnalysis(products: Product[]) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const summary = products.map(p => `${p.name} (Stock: ${p.stock}, Price: ₹${p.price})`).join(', ');
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Analyze this inventory for a commercial vehicle marketplace: ${summary}. 
      Provide a professional report including: 
      1. Inventory Health (which brands/models are dominant or lacking),
      2. Liquidity Risk (high-value stock that might be slow to move),
      3. Actionable Recommendation.
      Keep it strictly professional and under 100 words. Format with clear headings.`,
    });
    return response.text;
  } catch (error) {
    console.error("Inventory Analysis Error:", error);
    return "Analysis currently unavailable. Please check stock levels manually.";
  }
}
