import React, { useState } from 'react';
import { Coffee, DollarSign, LayoutDashboard, Settings, ShoppingBag, TrendingUp, Menu } from 'lucide-react';
import { ViewState, Material, Product, FixedCost } from './types';
import { INITIAL_MATERIALS, INITIAL_PRODUCTS, INITIAL_FIXED_COSTS } from './constants';
import { Dashboard } from './components/Dashboard';
import { MaterialsView } from './components/MaterialsView';
import { ProductsView } from './components/ProductsView';
import { FixedCostsView } from './components/FixedCostsView';
import { SalesInputView } from './components/SalesInputView';

/**
 * The main application component.
 * Manages the overall state and renders different views based on user interaction.
 * @returns {JSX.Element} The rendered application.
 */
export default function App() {
    /**
     * @state {ViewState} view - The current view being displayed.
     * @state {boolean} mobileMenuOpen - Whether the mobile menu is open.
     */
    const [view, setView] = useState<ViewState>('dashboard');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    /**
     * @state {Material[]} materials - The list of raw materials.
     * @state {Product[]} products - The list of products on the menu.
     * @state {FixedCost[]} fixedCosts - The list of monthly fixed costs.
     */
    const [materials, setMaterials] = useState<Material[]>(INITIAL_MATERIALS);
    const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
    const [fixedCosts, setFixedCosts] = useState<FixedCost[]>(INITIAL_FIXED_COSTS);

    /**
     * A reusable navigation item component.
     * @param {object} props - The component props.
     * @param {ViewState} props.id - The view state to switch to on click.
     * @param {any} props.icon - The icon component to display.
     * @param {string} props.label - The text label for the navigation item.
     * @returns {JSX.Element} The rendered navigation item.
     */
    const NavItem = ({ id, icon: Icon, label }: { id: ViewState, icon: any, label: string }) => (
        <button 
            onClick={() => { setView(id); setMobileMenuOpen(false); }}
            className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${
                view === id 
                ? 'bg-coffee-600 text-white shadow-lg shadow-coffee-200' 
                : 'text-gray-500 hover:bg-white hover:text-coffee-700'
            }`}
        >
            <Icon size={20} />
            <span className="font-medium">{label}</span>
        </button>
    );

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-[#F5F5F4] text-right font-sans" dir="rtl">
            
            {/* Sidebar Desktop */}
            <aside className="hidden md:flex flex-col w-64 bg-[#fbfbfb] border-l border-gray-200 p-6 fixed h-full right-0 top-0 z-10">
                <div className="flex items-center gap-3 mb-10 px-2">
                    <div className="w-10 h-10 bg-coffee-600 rounded-xl flex items-center justify-center text-white shadow-lg">
                        <Coffee size={24} />
                    </div>
                    <div>
                        <h1 className="font-bold text-xl text-coffee-900">کافه حساب</h1>
                        <p className="text-xs text-gray-400">مدیریت هوشمند کافه</p>
                    </div>
                </div>
                
                <nav className="space-y-2 flex-1">
                    <NavItem id="dashboard" icon={LayoutDashboard} label="داشبورد و تحلیل" />
                    <NavItem id="sales" icon={TrendingUp} label="فروش روزانه" />
                    <NavItem id="products" icon={Coffee} label="منو و قیمت‌گذاری" />
                    <NavItem id="materials" icon={ShoppingBag} label="مواد اولیه" />
                    <NavItem id="costs" icon={DollarSign} label="هزینه‌های ثابت" />
                </nav>

                <div className="mt-auto pt-6 border-t border-gray-100">
                    <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                        <p className="text-xs text-gray-400 mb-2">نسخه 1.0.0</p>
                        <p className="text-xs text-gray-500 leading-relaxed">
                            قدرت گرفته از <span className="text-coffee-600 font-bold">Gemini AI</span>
                        </p>
                    </div>
                </div>
            </aside>

            {/* Mobile Header */}
            <header className="md:hidden bg-white p-4 flex justify-between items-center shadow-sm sticky top-0 z-20">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-coffee-600 rounded-lg flex items-center justify-center text-white">
                        <Coffee size={18} />
                    </div>
                    <span className="font-bold text-coffee-800">کافه حساب</span>
                </div>
                <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 text-gray-600">
                    <Menu size={24} />
                </button>
            </header>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="md:hidden fixed inset-0 z-30 bg-black/20 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
                    <div className="bg-white w-3/4 h-full p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
                        <h2 className="text-xl font-bold mb-6 text-coffee-800">منو</h2>
                        <nav className="space-y-2">
                            <NavItem id="dashboard" icon={LayoutDashboard} label="داشبورد" />
                            <NavItem id="sales" icon={TrendingUp} label="فروش" />
                            <NavItem id="products" icon={Coffee} label="محصولات" />
                            <NavItem id="materials" icon={ShoppingBag} label="مواد اولیه" />
                            <NavItem id="costs" icon={DollarSign} label="هزینه‌ها" />
                        </nav>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="flex-1 md:mr-64 p-4 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
                
                <header className="mb-8 hidden md:block">
                    <h2 className="text-2xl font-bold text-gray-800">
                        {view === 'dashboard' && 'داشبورد مدیریتی'}
                        {view === 'sales' && 'مدیریت فروش'}
                        {view === 'products' && 'مدیریت محصولات'}
                        {view === 'materials' && 'مواد اولیه'}
                        {view === 'costs' && 'هزینه‌های جاری'}
                    </h2>
                    <p className="text-gray-400 text-sm mt-1">
                        {view === 'dashboard' && 'نمای کلی وضعیت مالی کافه شما'}
                        {view === 'sales' && 'تعداد فروش تقریبی محصولات را وارد کنید'}
                        {view === 'products' && 'رسپی‌ها و قیمت فروش را تنظیم کنید'}
                        {view === 'materials' && 'قیمت خرید مواد اولیه را به‌روز نگه دارید'}
                        {view === 'costs' && 'هزینه‌های سربار ماهانه را مدیریت کنید'}
                    </p>
                </header>

                <div className="animate-fade-in">
                    {view === 'dashboard' && (
                        <Dashboard 
                            products={products}
                            fixedCosts={fixedCosts}
                            materials={materials}
                        />
                    )}
                    {view === 'materials' && (
                        <MaterialsView materials={materials} setMaterials={setMaterials} />
                    )}
                    {view === 'products' && (
                        <ProductsView products={products} setProducts={setProducts} materials={materials} />
                    )}
                    {view === 'costs' && (
                        <FixedCostsView costs={fixedCosts} setCosts={setFixedCosts} />
                    )}
                    {view === 'sales' && (
                        <SalesInputView products={products} setProducts={setProducts} />
                    )}
                </div>
            </main>
        </div>
    );
}