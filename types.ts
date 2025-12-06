/**
 * Represents a raw material.
 */
export interface Material {
    id: string;
    name: string;
    unit: string; // e.g., 'kg', 'liter', 'pack'
    costPerUnit: number; // Cost in Toman
}

/**
 * Represents an ingredient in a recipe.
 */
export interface Ingredient {
    materialId: string;
    amount: number; // Amount used in the recipe (relative to unit, e.g. 0.018 for 18g if unit is kg)
}

/**
 * Represents a product on the menu.
 */
export interface Product {
    id: string;
    name: string;
    sellingPrice: number;
    recipe: Ingredient[];
    dailySalesEstimate: number;
    unit: string; // 'فنجان', 'کیلو', 'بسته', 'عدد'
}

/**
 * Represents a fixed monthly cost.
 */
export interface FixedCost {
    id: string;
    name: string;
    amount: number; // Monthly cost
}

/**
 * Represents the different views in the application.
 */
export type ViewState = 'dashboard' | 'materials' | 'products' | 'costs' | 'sales';

/**
 * Represents a summary of the financial calculations.
 */
export interface FinancialSummary {
    totalRevenueMonthly: number;
    totalVariableCostMonthly: number;
    totalFixedCostMonthly: number;
    netProfitMonthly: number;
    breakEvenDailySales: number; // Approximate cups per day
}