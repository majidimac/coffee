import { GoogleGenAI } from "@google/genai";
import { Product, Material, FixedCost } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
const modelName = 'gemini-2.5-flash';

/**
 * Gets a price suggestion from the Gemini AI model.
 * @param {string} productName - The name of the product.
 * @param {number} costPrice - The cost price of the product.
 * @param {Product[]} allProducts - The list of all products.
 * @returns {Promise<string>} A promise that resolves to the price suggestion.
 */
export const getPriceSuggestion = async (
    productName: string, 
    costPrice: number, 
    allProducts: Product[]
): Promise<string> => {
    try {
        const prompt = `
        I am running a cafe in Iran. Currency is Toman.
        I want to set a price for a product named "${productName}".
        The raw material cost (COGS) for this item is ${costPrice.toLocaleString()} Toman.
        Current menu items and prices: ${allProducts.map(p => `${p.name}: ${p.sellingPrice}`).join(', ')}.
        
        Please suggest a selling price range (Minimum, Recommended, Premium) considering a healthy profit margin for a cafe (typically 3x to 5x cost).
        Keep the response short, in Persian, and formatted as a simple list.
        `;

        const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Gemini Error:", error);
        return "متاسفانه در حال حاضر امکان دریافت پیشنهاد قیمت وجود ندارد.";
    }
};

/**
 * Gets a business analysis from the Gemini AI model.
 * @param {Product[]} products - The list of products.
 * @param {Material[]} materials - The list of materials.
 * @param {FixedCost[]} fixedCosts - The list of fixed costs.
 * @param {{ revenue: number; cost: number; profit: number; fixed: number }} summary - The financial summary.
 * @returns {Promise<string>} A promise that resolves to the business analysis.
 */
export const getBusinessAnalysis = async (
    products: Product[],
    materials: Material[],
    fixedCosts: FixedCost[],
    summary: { revenue: number; cost: number; profit: number; fixed: number }
): Promise<string> => {
    try {
        const prompt = `
        Act as a senior cafe business consultant. Analyze these monthly figures for a cafe in Iran (Currency: Toman).
        
        Financials:
        - Total Revenue: ${summary.revenue.toLocaleString()}
        - Total Fixed Costs: ${summary.fixed.toLocaleString()}
        - Net Profit: ${summary.profit.toLocaleString()}
        
        Menu Performance (Daily Sales):
        ${products.map(p => `- ${p.name}: ${p.dailySalesEstimate} sales/day`).join('\n')}
        
        Fixed Costs Breakdown:
        ${fixedCosts.map(f => `- ${f.name}: ${f.amount}`).join('\n')}

        Task:
        1. Calculate the break-even point in terms of "Average cups per day".
        2. Give 3 specific, actionable tips to increase profit or reduce risk based on this data.
        3. Write the response in Persian, in a friendly and professional tone.
        `;

        const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
        });

        return response.text;
    } catch (error) {
        console.error("Gemini Error:", error);
        return "خطا در تحلیل هوشمند.";
    }
};