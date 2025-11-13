
import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Search, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';

const ORDER_STATUSES = ["Processing", "Shipped", "Delivered", "Cancelled"];

const AdminOrdersPage = () => {
    const { getAllOrders, updateOrderStatus } = useAuth();
    const [orders, setOrders] = useState(() => getAllOrders());

    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('All');

    const filteredOrders = useMemo(() => {
        return orders
            .filter(order => statusFilter === 'All' || order.status === statusFilter)
            .filter(order =>
                order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.shippingAddress.fullName.toLowerCase().includes(searchTerm.toLowerCase())
            )
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }, [orders, searchTerm, statusFilter]);

    const handleStatusUpdate = (orderId, newStatus) => {
        const success = updateOrderStatus(orderId, newStatus);
        if (success) {
            setOrders(prevOrders => prevOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
        }
    };
    
    const isSyrianOrder = (order) => order.shippingAddress.country === 'Syria';
    const getCurrency = (order) => isSyrianOrder(order) ? 'ل.س' : '$';

    return (
        <>
            <Helmet>
                <title>إدارة الطلبات - المسؤول</title>
            </Helmet>
            <div>
                <h1 className="text-3xl font-bold mb-6">إدارة الطلبات</h1>
                
                <div className="mb-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md flex gap-4">
                    <div className="relative flex-grow">
                         <input
                            type="text"
                            placeholder="ابحث بالمعرف أو اسم العميل..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border"
                        />
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    </div>
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="p-2 border rounded-lg bg-white dark:bg-gray-700"
                    >
                        <option value="All">كل الحالات</option>
                        {ORDER_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}
                    </select>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                    <table className="w-full text-sm text-right text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">معرف الطلب</th>
                                <th scope="col" className="px-6 py-3">العميل</th>
                                <th scope="col" className="px-6 py-3">التاريخ</th>
                                <th scope="col" className="px-6 py-3">الحالة</th>
                                <th scope="col" className="px-6 py-3">الإجمالي</th>
                                <th scope="col" className="px-6 py-3">الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredOrders.map(order => (
                                <tr key={order.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-6 py-4 font-mono text-xs">{order.id}</td>
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{order.shippingAddress.fullName}</td>
                                    <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4">
                                         <select
                                            value={order.status}
                                            onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                                            className="p-1 border rounded-lg text-xs bg-white dark:bg-gray-700"
                                        >
                                            {ORDER_STATUSES.map(status => <option key={status} value={status}>{status}</option>)}
                                        </select>
                                    </td>
                                    <td className="px-6 py-4">{order.total.toFixed(2)} {getCurrency(order)}</td>
                                    <td className="px-6 py-4 flex gap-2">
                                        <Link to={`/admin/orders/${order.id}`}>
                                            <Button variant="ghost" size="sm">
                                                <Eye className="w-4 h-4" />
                                            </Button>
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 {filteredOrders.length === 0 && (
                    <div className="text-center py-10 bg-white dark:bg-gray-800 rounded-b-lg">
                        <p>لم يتم العثور على طلبات.</p>
                    </div>
                )}
            </div>
        </>
    );
};

export default AdminOrdersPage;
