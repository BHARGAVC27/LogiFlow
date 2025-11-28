import Link from 'next/link';
import { LayoutDashboard, Map, Settings, Truck } from 'lucide-react';
import { DashboardProvider } from './DashboardContext';

export default function DashboardLayout({ children }) {
    return (
        <DashboardProvider>
            <div className="flex h-screen bg-slate-950 text-slate-100">
                {/* Sidebar */}
                <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">
                    <div className="p-6">
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                            LogiFlow
                        </h1>
                        <p className="text-xs text-slate-500 mt-1">Supply Chain Digital Twin</p>
                    </div>

                    <nav className="flex-1 px-4 space-y-2">
                        <NavLink href="/dashboard" icon={<LayoutDashboard size={20} />} label="Overview" />
                        <NavLink href="/dashboard/map" icon={<Map size={20} />} label="Live Map" />
                        <NavLink href="/dashboard/vehicles" icon={<Truck size={20} />} label="Vehicles" />
                        <NavLink href="/dashboard/settings" icon={<Settings size={20} />} label="Settings" />
                    </nav>

                    <div className="p-4 border-t border-slate-800">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold">
                                JD
                            </div>
                            <div>
                                <p className="text-sm font-medium">John Doe</p>
                                <p className="text-xs text-slate-500">Logistics Manager</p>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 overflow-hidden relative">
                    {children}
                </main>
            </div>
        </DashboardProvider>
    );
}

function NavLink({ href, icon, label }) {
    return (
        <Link
            href={href}
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
            {icon}
            <span className="text-sm font-medium">{label}</span>
        </Link>
    );
}
