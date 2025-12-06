import React, { useState } from 'react';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { Material } from '../types';

/**
 * @interface Props
 * @property {Material[]} materials - The list of materials.
 * @property {React.Dispatch<React.SetStateAction<Material[]>>} setMaterials - The function to update the materials list.
 */
interface Props {
    materials: Material[];
    setMaterials: React.Dispatch<React.SetStateAction<Material[]>>;
}

/**
 * The MaterialsView component.
 * Displays a view for managing materials, including adding, updating, and deleting them.
 * @param {Props} props - The component props.
 * @returns {JSX.Element} The rendered materials view.
 */
export const MaterialsView: React.FC<Props> = ({ materials, setMaterials }) => {
    const [isEditing, setIsEditing] = useState<string | null>(null);
    const [newMaterial, setNewMaterial] = useState<Partial<Material>>({ name: '', unit: '', costPerUnit: 0 });

    /**
     * Handles adding a new material.
     */
    const handleAdd = () => {
        if (!newMaterial.name || !newMaterial.unit || !newMaterial.costPerUnit) return;
        const id = Date.now().toString();
        setMaterials([...materials, { id, name: newMaterial.name, unit: newMaterial.unit, costPerUnit: Number(newMaterial.costPerUnit) }]);
        setNewMaterial({ name: '', unit: '', costPerUnit: 0 });
    };

    /**
     * Handles deleting a material.
     * @param {string} id - The ID of the material to delete.
     */
    const handleDelete = (id: string) => {
        setMaterials(materials.filter(m => m.id !== id));
    };

    /**
     * Handles updating a material.
     * @param {string} id - The ID of the material to update.
     * @param {keyof Material} field - The field to update.
     * @param {string | number} value - The new value.
     */
    const handleUpdate = (id: string, field: keyof Material, value: string | number) => {
        setMaterials(materials.map(m => m.id === id ? { ...m, [field]: value } : m));
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-coffee-100">
            <h2 className="text-xl font-bold text-coffee-800 mb-4 flex items-center gap-2">
                <span className="bg-coffee-100 p-2 rounded-lg">☕</span> مواد اولیه و خرید
            </h2>
            <p className="text-sm text-gray-500 mb-6">قیمت خرید مواد اولیه را وارد کنید (مثلا قیمت یک کیلو قهوه).</p>

            <div className="overflow-x-auto">
                <table className="w-full text-right">
                    <thead>
                        <tr className="border-b border-coffee-200 text-coffee-600 text-sm">
                            <th className="pb-3 px-2">نام کالا</th>
                            <th className="pb-3 px-2">واحد (کیلو/لیتر)</th>
                            <th className="pb-3 px-2">قیمت خرید (تومان)</th>
                            <th className="pb-3 px-2">عملیات</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm text-gray-700">
                        {materials.map(mat => (
                            <tr key={mat.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                <td className="py-3 px-2">
                                    <input 
                                        type="text" 
                                        value={mat.name} 
                                        onChange={(e) => handleUpdate(mat.id, 'name', e.target.value)}
                                        className="bg-transparent w-full focus:outline-none focus:text-coffee-600 font-medium"
                                    />
                                </td>
                                <td className="py-3 px-2">
                                    <input 
                                        type="text" 
                                        value={mat.unit} 
                                        onChange={(e) => handleUpdate(mat.id, 'unit', e.target.value)}
                                        className="bg-transparent w-20 focus:outline-none"
                                    />
                                </td>
                                <td className="py-3 px-2">
                                    <input 
                                        type="number" 
                                        value={mat.costPerUnit} 
                                        onChange={(e) => handleUpdate(mat.id, 'costPerUnit', Number(e.target.value))}
                                        className="bg-transparent w-full focus:outline-none"
                                    />
                                </td>
                                <td className="py-3 px-2">
                                    <button onClick={() => handleDelete(mat.id)} className="text-red-400 hover:text-red-600 p-1">
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        <tr className="bg-coffee-50">
                            <td className="py-3 px-2 rounded-r-lg">
                                <input 
                                    placeholder="نام ماده جدید..." 
                                    className="bg-transparent w-full outline-none"
                                    value={newMaterial.name}
                                    onChange={e => setNewMaterial({...newMaterial, name: e.target.value})}
                                />
                            </td>
                            <td className="py-3 px-2">
                                <input 
                                    placeholder="واحد" 
                                    className="bg-transparent w-20 outline-none"
                                    value={newMaterial.unit}
                                    onChange={e => setNewMaterial({...newMaterial, unit: e.target.value})}
                                />
                            </td>
                            <td className="py-3 px-2">
                                <input 
                                    type="number"
                                    placeholder="قیمت" 
                                    className="bg-transparent w-full outline-none"
                                    value={newMaterial.costPerUnit || ''}
                                    onChange={e => setNewMaterial({...newMaterial, costPerUnit: Number(e.target.value)})}
                                />
                            </td>
                            <td className="py-3 px-2 rounded-l-lg">
                                <button onClick={handleAdd} className="bg-coffee-600 text-white p-2 rounded-full hover:bg-coffee-700 transition-colors">
                                    <Plus size={18} />
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};