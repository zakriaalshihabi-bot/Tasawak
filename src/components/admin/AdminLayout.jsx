
import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, ShoppingCart, LogOut, UserCog, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';

const AdminLayout = ({ children }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    const navItems = [
        { href: '/admin/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
        { href: '/admin/users', label: 'المستخدمون', icon: Users },
        { href: '/admin/orders', label: 'الطلبات', icon: ShoppingCart },
        { href: '/admin/employees', label: 'الموظفون', icon: UserCog },
        { href: '/admin/settings', label: 'الإعدادات', icon: Settings },
    ];

    return (
        <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            <aside className="w-64 bg-white dark:bg-gray-800 p-4 flex flex-col justify-between shadow-lg">
                <div>
                    <div className="text-2xl font-bold text-red-600 mb-8 px-2">Tasawak لوحة التحكم</div>
                    <nav className="space-y-2">
                        {navItems.map((item) => (
                            <Link key={item.href} to={item.href}>
                                <Button
                                    variant={location.pathname.startsWith(item.href) ? 'secondary' : 'ghost'}
                                    className="w-full justify-start"
                                >
                                    <item.icon className="w-5 h-5 ml-3" />
                                    {item.label}
                                </Button>
                            </Link>
                        ))}
                    </nav>
                </div>
                <div>
                    <Button variant="ghost" className="w-full justify-start" onClick={handleLogout}>
                        <LogOut className="w-5 h-5 ml-3" />
                        تسجيل الخروج
                    </Button>
                </div>
            </aside>
            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
};

export default AdminLayout;
