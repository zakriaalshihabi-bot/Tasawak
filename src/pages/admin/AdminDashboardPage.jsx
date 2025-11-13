
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, ShoppingCart, DollarSign, Clock } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

const StatCard = ({ icon, title, value, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md flex items-center"
    >
        <div className={`p-3 rounded-full mr-4 ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{title}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
        </div>
    </motion.div>
);


const AdminDashboardPage = () => {
    const { getAllUsers, getAllOrders } = useAuth();
    const allUsers = getAllUsers();
    const allOrders = getAllOrders();

    const totalRevenue = allOrders.reduce((sum, order) => sum + order.total, 0);

    const recentOrdersCount = allOrders.filter(order => {
        const orderDate = new Date(order.createdAt);
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
        return orderDate > sevenDaysAgo;
    }).length;

    return (
        <>
            <Helmet>
                <title>لوحة التحكم - المسؤول</title>
            </Helmet>
            <div>
                <h1 className="text-3xl font-bold mb-6">لوحة تحكم المسؤول</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                        icon={<Users className="w-6 h-6 text-blue-500" />}
                        title="إجمالي المستخدمين"
                        value={allUsers.length}
                        color="bg-blue-100 dark:bg-blue-900"
                        delay={0.1}
                    />
                    <StatCard
                        icon={<ShoppingCart className="w-6 h-6 text-green-500" />}
                        title="إجمالي الطلبات"
                        value={allOrders.length}
                        color="bg-green-100 dark:bg-green-900"
                        delay={0.2}
                    />
                    <StatCard
                        icon={<DollarSign className="w-6 h-6 text-yellow-500" />}
                        title="إجمالي الإيرادات"
                        value={`$${totalRevenue.toFixed(2)}`}
                        color="bg-yellow-100 dark:bg-yellow-900"
                        delay={0.3}
                    />
                    <StatCard
                        icon={<Clock className="w-6 h-6 text-purple-500" />}
                        title="الطلبات الأخيرة (7 أيام)"
                        value={recentOrdersCount}
                        color="bg-purple-100 dark:bg-purple-900"
                        delay={0.4}
                    />
                </div>
            </div>
        </>
    );
};

export default AdminDashboardPage;
