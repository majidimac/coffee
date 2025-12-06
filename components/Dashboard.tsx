import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Product, FixedCost, Material } from '../types';
import { Brain, DollarSign, AlertTriangle, CheckCircle } from 'lucide-react';
import { getBusinessAnalysis } from '../services/geminiService';

/**
 * @interface Props
 * @property {Product[]} products - The list of products.
 * @property {FixedCost[]} fixedCosts - The list of fixed costs.
 * @property {Material[]} materials - The list of materials.
 */
interface Props {
    products: Product[];
    fixedCosts: FixedCost[];
    materials: Material[];
}

/**
 * The Dashboard component.
 * Displays a dashboard with financial calculations, charts, and AI-powered business analysis.
 * @param {Props} props - The component props.
 * @returns {JSX.Element} The rendered dashboard.
 */
export const Dashboard: React.FC<Props> = ({ products, fixedCosts, materials }) => {
    /**
     * @state {string} aiAnalysis - The AI-generated business analysis.
     * @state {boolean} analyzing - Whether the AI analysis is in progress.
     */
    const [aiAnalysis, setAiAnalysis] = useState<string>('');
    const [analyzing, setAnalyzing] = useState(false);

    // Calculations
    const totalFixedCostMonthly = fixedCosts.reduce((acc, curr) => acc + curr.amount, 0);
    
    let totalRevenueDaily = 0;
    let totalVariableCostDaily = 0;

    products.forEach(p => {
        const dailyRevenue = p.sellingPrice * p.dailySalesEstimate;
        const unitCost = p.recipe.reduce((total, ing) => {
            const mat = materials.find(m => m.id === ing.materialId);
            return total + (mat ? mat.costPerUnit * ing.amount : 0);
        }, 0);
        const dailyCost = unitCost * p.dailySalesEstimate;

        totalRevenueDaily += dailyRevenue;
        totalVariableCostDaily += dailyCost;
    });

    const totalRevenueMonthly = totalRevenueDaily * 30;
    const totalVariableCostMonthly = totalVariableCostDaily * 30;
    const totalCostMonthly = totalFixedCostMonthly + totalVariableCostMonthly;
    const netProfitMonthly = totalRevenueMonthly - totalCostMonthly;
    const isProfitable = netProfitMonthly > 0;

    // Break Even Analysis (Rough estimate)
    // Weighted Average Contribution Margin
    const totalDailyMargin = products.reduce((acc, p) => {
        const cost = p.recipe.reduce((t, i) => {
             const m = materials.find(mat => mat.id === i.materialId);
             return t + (m ? m.costPerUnit * i.amount : 0);
        }, 0);
        return acc + (p.sellingPrice - cost) * (p.dailySalesEstimate || 0); 
    }, 0);
    
    const totalDailySalesCount = products.reduce((acc, p) => acc + (p.dailySalesEstimate || 0), 0);
    const avgMarginPerUnit = totalDailySalesCount > 0 ? totalDailyMargin / totalDailySalesCount : 0;
    
    const breakEvenUnitsMonthly = avgMarginPerUnit > 0 ? totalFixedCostMonthly / avgMarginPerUnit : 0;
    const breakEvenUnitsDaily = Math.round(breakEvenUnitsMonthly / 30);
    
    const chartData = [
        { name: 'درآمد', amount: totalRevenueMonthly, fill: '#10b981' },
        { name: 'هزینه متغیر', amount: totalVariableCostMonthly, fill: '#f59e0b' },
        { name: 'هزینه ثابت', amount: totalFixedCostMonthly, fill: '#ef4444' },
    ];

    const handleAnalyze = async () => {
        setAnalyzing(true);
        const summary = {
            revenue: totalRevenueMonthly,
            cost: totalCostMonthly,
            profit: netProfitMonthly,
            fixed: totalFixedCostMonthly
        };
        const text = await getBusinessAnalysis(products, materials, fixedCosts, summary);
        setAiAnalysis(text);
        setAnalyzing(false);
    };

    return (
        <div className="space-y-6">
            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="text-gray-500 text-sm mb-1">درآمد ماهانه</div>
                    <div className="text-2xl font-bold text-gray-800">{Math.round(totalRevenueMonthly / 1000000).toLocaleString()} <span className="text-sm font-normal text-gray-400">میلیون تومان</span></div>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                    <div className="text-gray-500 text-sm mb-1">هزینه کل ماهانه</div>
                    <div className="text-2xl font-bold text-gray-800">{Math.round(totalCostMonthly / 1000000).toLocaleString()} <span className="text-sm font-normal text-gray-400">میلیون تومان</span></div>
                </div>
                <div className={`p-5 rounded-2xl shadow-sm border ${isProfitable ? 'bg-green-50 border-green-100' : 'bg-red-50 border-red-100'}`}>
                    <div className={isProfitable ? 'text-green-600 text-sm mb-1' : 'text-red-600 text-sm mb-1'}>سود/زیان خالص</div>
                    <div className={`text-2xl font-bold ${isProfitable ? 'text-green-700' : 'text-red-700'}`}>
                        {Math.round(netProfitMonthly / 1000000).toLocaleString()} <span className="text-sm font-normal opacity-70">میلیون</span>
                    </div>
                </div>
                 <div className="bg-gradient-to-br from-coffee-600 to-coffee-800 p-5 rounded-2xl shadow-lg text-white">
                    <div className="text-coffee-100 text-sm mb-1">نقطه سر به سر (روزانه)</div>
                    <div className="text-3xl font-bold">{breakEvenUnitsDaily} <span className="text-base font-normal">فروش</span></div>
                    <div className="text-xs mt-2 opacity-80 flex items-center gap-1">
                        {totalDailySalesCount >= breakEvenUnitsDaily ? <CheckCircle size={14} /> : <AlertTriangle size={14} />}
                        فروش فعلی: {Math.round(totalDailySalesCount)} واحد/فنجان
                    </div>
                </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-80">
                    <h3 className="font-bold text-gray-700 mb-4">نمودار مالی ماهانه</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} />
                            <YAxis hide />
                            <Tooltip 
                                formatter={(value: number) => value.toLocaleString()}
                                cursor={{fill: '#f9f9f9'}}
                                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                            />
                            <Bar dataKey="amount" radius={[8, 8, 0, 0]} barSize={60} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10 pointer-events-none"></div>
                    
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Brain className="text-purple-600" />
                        تحلیل هوشمند کسب‌وکار
                    </h3>
                    
                    <p className="text-sm text-gray-500 mb-4">
                        برای دریافت تحلیل دقیق وضعیت مالی کافه و پیشنهادهای بهبود، از هوش مصنوعی کمک بگیرید.
                    </p>

                    <button 
                        onClick={handleAnalyze}
                        disabled={analyzing}
                        className="w-full py-3 bg-purple-600 text-white rounded-xl shadow-md hover:bg-purple-700 transition-all font-medium flex justify-center items-center gap-2"
                    >
                        {analyzing ? 'در حال تفکر...' : 'دریافت تحلیل هوشمند'}
                    </button>

                    {aiAnalysis && (
                        <div className="mt-4 p-3 bg-purple-50 rounded-xl text-xs text-gray-800 leading-6 max-h-40 overflow-y-auto custom-scrollbar border border-purple-100 whitespace-pre-line">
                            {aiAnalysis}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};