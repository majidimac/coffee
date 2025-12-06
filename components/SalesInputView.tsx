import React from 'react';
import { Product } from '../types';

/**
 * @interface Props
 * @property {Product[]} products - The list of products.
 * @property {React.Dispatch<React.SetStateAction<Product[]>>} setProducts - The function to update the products list.
 */
interface Props {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
}

/**
 * The SalesInputView component.
 * Displays a view for inputting daily sales estimates for each product.
 * @param {Props} props - The component props.
 * @returns {JSX.Element} The rendered sales input view.
 */
export const SalesInputView: React.FC<Props> = ({ products, setProducts }) => {

    /**
     * Handles updating the daily sales estimate for a product.
     * @param {string} id - The ID of the product to update.
     * @param {number} val - The new daily sales estimate.
     */
    const handleUpdate = (id: string, val: number) => {
        setProducts(products.map(p => p.id === id ? { ...p, dailySalesEstimate: val } : p));
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-coffee-100">
            <h2 className="text-xl font-bold text-coffee-800 mb-4 flex items-center gap-2">
                <span className="bg-coffee-100 p-2 rounded-lg">📈</span> فروش روزانه
            </h2>
            <p className="text-sm text-gray-500 mb-6">تعداد فروش تقریبی هر محصول در یک روز معمولی را وارد کنید.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {products.map(p => (
                    <div key={p.id} className="p-4 border border-gray-100 rounded-xl bg-gray-50 flex flex-col gap-2">
                        <label className="font-bold text-gray-700 text-sm truncate" title={p.name}>{p.name}</label>
                        <div className="flex items-center gap-2">
                            <input 
                                type="range" 
                                min="0" 
                                max="100" 
                                step="0.1"
                                value={p.dailySalesEstimate} 
                                onChange={(e) => handleUpdate(p.id, Number(e.target.value))}
                                className="flex-1 h-2 bg-coffee-200 rounded-lg appearance-none cursor-pointer accent-coffee-600"
                            />
                            <div className="flex items-center gap-1 w-24">
                                <input 
                                    type="number" 
                                    value={p.dailySalesEstimate}
                                    step="0.1"
                                    onChange={(e) => handleUpdate(p.id, Number(e.target.value))}
                                    className="w-14 p-1 text-center font-bold text-coffee-800 bg-white border rounded text-sm"
                                />
                                <span className="text-xs text-gray-500">{p.unit || 'عدد'}</span>
                            </div>
                        </div>
                        <div className="text-xs text-gray-500 text-right flex justify-between">
                            <span>تعداد فروش ({p.unit || 'عدد'})</span>
                            <span>درآمد: {Math.round(p.dailySalesEstimate * p.sellingPrice).toLocaleString()}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};