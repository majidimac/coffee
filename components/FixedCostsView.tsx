import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { FixedCost } from '../types';

/**
 * @interface Props
 * @property {FixedCost[]} costs - The list of fixed costs.
 * @property {React.Dispatch<React.SetStateAction<FixedCost[]>>} setCosts - The function to update the fixed costs list.
 */
interface Props {
    costs: FixedCost[];
    setCosts: React.Dispatch<React.SetStateAction<FixedCost[]>>;
}

/**
 * The FixedCostsView component.
 * Displays a view for managing fixed costs.
 * @param {Props} props - The component props.
 * @returns {JSX.Element} The rendered fixed costs view.
 */
export const FixedCostsView: React.FC<Props> = ({ costs, setCosts }) => {
    const [newCost, setNewCost] = useState<Partial<FixedCost>>({ name: '', amount: 0 });

    /**
     * Handles adding a new fixed cost.
     */
    const handleAdd = () => {
        if (!newCost.name || !newCost.amount) return;
        setCosts([...costs, { id: Date.now().toString(), name: newCost.name, amount: Number(newCost.amount) }]);
        setNewCost({ name: '', amount: 0 });
    };

    /**
     * Handles deleting a fixed cost.
     * @param {string} id - The ID of the fixed cost to delete.
     */
    const handleDelete = (id: string) => {
        setCosts(costs.filter(c => c.id !== id));
    };

    const totalFixed = costs.reduce((sum, c) => sum + c.amount, 0);

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-coffee-100">
            <h2 className="text-xl font-bold text-coffee-800 mb-4 flex items-center gap-2">
                <span className="bg-coffee-100 p-2 rounded-lg">💡</span> هزینه‌های ثابت ماهانه
            </h2>
            <p className="text-sm text-gray-500 mb-6">هزینه‌هایی که به فروش ربطی ندارند مثل اجاره، حقوق ثابت و قبوض.</p>

            <div className="space-y-3">
                {costs.map(cost => (
                    <div key={cost.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <span className="font-medium text-gray-700">{cost.name}</span>
                        <div className="flex items-center gap-4">
                            <span className="text-coffee-700 font-bold">{cost.amount.toLocaleString()} تومان</span>
                            <button onClick={() => handleDelete(cost.id)} className="text-gray-400 hover:text-red-500">
                                <Trash2 size={16} />
                            </button>
                        </div>
                    </div>
                ))}

                <div className="flex items-center gap-2 mt-4 p-2 border-t border-dashed border-gray-300 pt-4">
                    <input 
                        className="flex-1 p-2 border rounded-lg text-sm bg-gray-50 focus:border-coffee-400 outline-none"
                        placeholder="عنوان هزینه (مثلا تعمیرات)"
                        value={newCost.name}
                        onChange={e => setNewCost({...newCost, name: e.target.value})}
                    />
                    <input 
                        type="number"
                        className="w-32 p-2 border rounded-lg text-sm bg-gray-50 focus:border-coffee-400 outline-none"
                        placeholder="مبلغ"
                        value={newCost.amount || ''}
                        onChange={e => setNewCost({...newCost, amount: Number(e.target.value)})}
                    />
                    <button onClick={handleAdd} className="bg-coffee-600 text-white px-4 py-2 rounded-lg hover:bg-coffee-700">
                        افزودن
                    </button>
                </div>
            </div>

            <div className="mt-6 p-4 bg-coffee-50 rounded-xl flex justify-between items-center">
                <span className="text-coffee-800 font-medium">مجموع هزینه‌های ثابت:</span>
                <span className="text-xl font-bold text-coffee-900">{totalFixed.toLocaleString()} تومان</span>
            </div>
        </div>
    );
};