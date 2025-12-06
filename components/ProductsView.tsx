import React, { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp, Sparkles, ShoppingBag } from 'lucide-react';
import { Product, Material } from '../types';
import { getPriceSuggestion } from '../services/geminiService';

/**
 * @interface Props
 * @property {Product[]} products - The list of products.
 * @property {React.Dispatch<React.SetStateAction<Product[]>>} setProducts - The function to update the products list.
 * @property {Material[]} materials - The list of available materials.
 */
interface Props {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
    materials: Material[];
}

/**
 * The ProductsView component.
 * Displays a view for managing products, including their recipes and pricing.
 * @param {Props} props - The component props.
 * @returns {JSX.Element} The rendered products view.
 */
export const ProductsView: React.FC<Props> = ({ products, setProducts, materials }) => {
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [suggestion, setSuggestion] = useState<string>('');
    const [loadingSuggestion, setLoadingSuggestion] = useState(false);

    /**
     * Calculates the cost of a single product based on its recipe.
     * @param {Product} product - The product to calculate the cost for.
     * @returns {number} The calculated cost.
     */
    const calculateProductCost = (product: Product) => {
        return product.recipe.reduce((total, ing) => {
            const mat = materials.find(m => m.id === ing.materialId);
            return total + (mat ? mat.costPerUnit * ing.amount : 0);
        }, 0);
    };

    /**
     * Fetches a price suggestion from the AI service.
     * @param {Product} product - The product to get a suggestion for.
     */
    const handleSuggestion = async (product: Product) => {
        setLoadingSuggestion(true);
        setSuggestion('');
        const cost = calculateProductCost(product);
        const result = await getPriceSuggestion(product.name, cost, products);
        setSuggestion(result);
        setLoadingSuggestion(false);
    };

    /**
     * Updates an ingredient in a product's recipe.
     * @param {string} productId - The ID of the product to update.
     * @param {number} ingIdx - The index of the ingredient to update.
     * @param {'amount' | 'materialId'} field - The field to update.
     * @param {any} value - The new value.
     */
    const updateIngredient = (productId: string, ingIdx: number, field: 'amount' | 'materialId', value: any) => {
        setProducts(products.map(p => {
            if (p.id !== productId) return p;
            const newRecipe = [...p.recipe];
            newRecipe[ingIdx] = { ...newRecipe[ingIdx], [field]: value };
            return { ...p, recipe: newRecipe };
        }));
    };

    /**
     * Adds a new ingredient to a product's recipe.
     * @param {string} productId - The ID of the product to add an ingredient to.
     */
    const addIngredient = (productId: string) => {
        setProducts(products.map(p => {
            if (p.id !== productId) return p;
            return { ...p, recipe: [...p.recipe, { materialId: materials[0]?.id || '', amount: 0 }] };
        }));
    };

    /**
     * Removes an ingredient from a product's recipe.
     * @param {string} productId - The ID of the product to remove an ingredient from.
     * @param {number} ingIdx - The index of the ingredient to remove.
     */
    const removeIngredient = (productId: string, ingIdx: number) => {
        setProducts(products.map(p => {
            if (p.id !== productId) return p;
            return { ...p, recipe: p.recipe.filter((_, idx) => idx !== ingIdx) };
        }));
    };
    
    /**
     * Adds a new, empty product to the list.
     */
    const addNewProduct = () => {
        const id = Date.now().toString();
        setProducts([...products, {
            id,
            name: 'محصول جدید',
            sellingPrice: 0,
            dailySalesEstimate: 0,
            unit: 'فنجان',
            recipe: []
        }]);
        setExpandedId(id);
    }

    /**
     * Adds a new retail product to the list.
     */
    const addRetailProduct = () => {
        const id = Date.now().toString();
        // Try to find a coffee material, otherwise first material
        const defaultMat = materials.find(m => m.name.includes('قهوه') || m.name.includes('coffee')) || materials[0];
        
        setProducts([...products, {
            id,
            name: defaultMat ? `فروش ${defaultMat.name}` : 'فروش کیلویی',
            sellingPrice: 0,
            dailySalesEstimate: 1,
            unit: 'کیلو',
            recipe: defaultMat ? [{ materialId: defaultMat.id, amount: 1 }] : []
        }]);
        setExpandedId(id);
    }

    /**
     * Deletes a product from the list.
     * @param {string} id - The ID of the product to delete.
     */
    const deleteProduct = (id: string) => {
        setProducts(products.filter(p => p.id !== id));
        if (expandedId === id) setExpandedId(null);
    }

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-coffee-100">
             <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <h2 className="text-xl font-bold text-coffee-800 flex items-center gap-2">
                    <span className="bg-coffee-100 p-2 rounded-lg">📋</span> منو و فروش
                </h2>
                <div className="flex gap-2">
                    <button onClick={addRetailProduct} className="flex items-center gap-2 text-sm bg-orange-100 text-orange-800 border border-orange-200 px-3 py-2 rounded-lg hover:bg-orange-200 transition-colors">
                        <ShoppingBag size={16} /> افزودن فروش کیلویی
                    </button>
                    <button onClick={addNewProduct} className="flex items-center gap-2 text-sm bg-coffee-600 text-white px-3 py-2 rounded-lg hover:bg-coffee-700 transition-colors">
                        <Plus size={16} /> محصول منو
                    </button>
                </div>
            </div>

            <div className="space-y-4">
                {products.map(product => {
                    const cost = calculateProductCost(product);
                    const profit = product.sellingPrice - cost;
                    const margin = product.sellingPrice > 0 ? ((profit / product.sellingPrice) * 100).toFixed(1) : '0';
                    const isExpanded = expandedId === product.id;

                    return (
                        <div key={product.id} className={`border rounded-xl transition-all ${isExpanded ? 'border-coffee-300 shadow-md bg-white' : 'border-gray-100 hover:border-coffee-200'}`}>
                            <div 
                                className="flex items-center justify-between p-4 cursor-pointer"
                                onClick={() => setExpandedId(isExpanded ? null : product.id)}
                            >
                                <div className="flex items-center gap-3 flex-1">
                                    <input 
                                        value={product.name}
                                        onChange={(e) => setProducts(products.map(p => p.id === product.id ? {...p, name: e.target.value} : p))}
                                        onClick={(e) => e.stopPropagation()}
                                        className="font-bold text-gray-800 bg-transparent focus:border-b border-coffee-400 outline-none w-full sm:w-auto min-w-[150px]"
                                        placeholder="نام محصول"
                                    />
                                    {isExpanded && (
                                        <select
                                            value={product.unit || 'فنجان'}
                                            onChange={(e) => setProducts(products.map(p => p.id === product.id ? {...p, unit: e.target.value} : p))}
                                            onClick={(e) => e.stopPropagation()}
                                            className="text-xs bg-gray-100 border border-gray-200 rounded px-2 py-1 outline-none"
                                        >
                                            <option value="فنجان">فنجان</option>
                                            <option value="کیلو">کیلو</option>
                                            <option value="بسته">بسته</option>
                                            <option value="عدد">عدد</option>
                                        </select>
                                    )}
                                    {!isExpanded && (
                                        <span className="text-xs px-2 py-1 bg-gray-100 rounded-md text-gray-500 hidden sm:inline-block">
                                            {product.unit || 'فنجان'}
                                        </span>
                                    )}
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-right hidden sm:block">
                                        <div className="text-xs text-gray-500">قیمت فروش</div>
                                        <div className="font-bold text-coffee-700">{product.sellingPrice.toLocaleString()}</div>
                                    </div>
                                    {isExpanded ? <ChevronUp size={20} className="text-gray-400" /> : <ChevronDown size={20} className="text-gray-400" />}
                                </div>
                            </div>

                            {isExpanded && (
                                <div className="p-4 border-t border-gray-100 bg-gray-50/50 rounded-b-xl">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Recipe Section */}
                                        <div>
                                            <h4 className="font-bold text-sm text-gray-700 mb-3">مواد تشکیل دهنده (رسپی / بسته بندی)</h4>
                                            <div className="space-y-2 mb-3">
                                                {product.recipe.map((ing, idx) => (
                                                    <div key={idx} className="flex items-center gap-2">
                                                        <select 
                                                            className="flex-1 text-sm p-2 rounded border border-gray-200 outline-none focus:border-coffee-400"
                                                            value={ing.materialId}
                                                            onChange={(e) => updateIngredient(product.id, idx, 'materialId', e.target.value)}
                                                        >
                                                            {materials.map(m => <option key={m.id} value={m.id}>{m.name} ({m.unit})</option>)}
                                                        </select>
                                                        <input 
                                                            type="number"
                                                            className="w-20 text-sm p-2 rounded border border-gray-200 outline-none focus:border-coffee-400"
                                                            placeholder="مقدار"
                                                            step="0.001"
                                                            value={ing.amount}
                                                            onChange={(e) => updateIngredient(product.id, idx, 'amount', Number(e.target.value))}
                                                        />
                                                        <button onClick={() => removeIngredient(product.id, idx)} className="text-red-400 hover:text-red-600">
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                ))}
                                                <button onClick={() => addIngredient(product.id)} className="text-xs text-coffee-600 font-medium flex items-center gap-1 hover:underline">
                                                    <Plus size={12} /> افزودن ماده
                                                </button>
                                            </div>
                                            <div className="bg-white p-2 rounded border border-gray-200 text-xs text-gray-600 flex justify-between">
                                                <span>هزینه مواد:</span>
                                                <span className="font-bold text-gray-800">{Math.round(cost).toLocaleString()} تومان</span>
                                            </div>
                                        </div>

                                        {/* Pricing Section */}
                                        <div className="flex flex-col gap-4">
                                            <div>
                                                <label className="block text-xs font-bold text-gray-600 mb-1">قیمت فروش (تومان)</label>
                                                <input 
                                                    type="number"
                                                    className="w-full p-2 rounded border border-gray-300 focus:border-coffee-500 outline-none font-bold text-lg"
                                                    value={product.sellingPrice}
                                                    onChange={(e) => setProducts(products.map(p => p.id === product.id ? {...p, sellingPrice: Number(e.target.value)} : p))}
                                                />
                                            </div>
                                            
                                            <div className="flex justify-between items-center text-sm p-3 bg-green-50 rounded-lg text-green-800 border border-green-100">
                                                <span>حاشیه سود ({margin}%):</span>
                                                <span className="font-bold text-lg">{Math.round(profit).toLocaleString()}</span>
                                            </div>

                                            <div className="mt-auto">
                                                <button 
                                                    onClick={() => handleSuggestion(product)}
                                                    disabled={loadingSuggestion}
                                                    className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-2 rounded-lg text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                                                >
                                                    <Sparkles size={16} /> 
                                                    {loadingSuggestion ? 'در حال تحلیل...' : 'پیشنهاد قیمت با هوش مصنوعی'}
                                                </button>
                                                
                                                {suggestion && (
                                                    <div className="mt-3 bg-indigo-50 border border-indigo-100 p-3 rounded-lg text-xs leading-relaxed text-indigo-900 whitespace-pre-line">
                                                        {suggestion}
                                                    </div>
                                                )}
                                            </div>
                                            
                                            <button onClick={() => deleteProduct(product.id)} className="text-red-500 text-xs self-end mt-2 hover:underline">
                                                حذف محصول
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};