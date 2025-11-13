
import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import { Search, Eye } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const AdminUsersPage = () => {
    const { getAllUsers, getUserOrders } = useAuth();
    const { toast } = useToast();
    const allUsers = getAllUsers();
    
    const [searchTerm, setSearchTerm] = useState('');
    
    const usersWithOrderCount = useMemo(() => {
        return allUsers.map(user => ({
            ...user,
            orderCount: getUserOrders(user.id).length
        }));
    }, [allUsers, getUserOrders]);

    const filteredUsers = useMemo(() => {
        return usersWithOrderCount.filter(user =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [usersWithOrderCount, searchTerm]);
    
    const viewUserDetails = (user) => {
        toast({
            title: `تفاصيل المستخدم: ${user.name}`,
            description: (
                <div className="text-right mt-2">
                    <p><strong>المعرف:</strong> {user.id}</p>
                    <p><strong>البريد الإلكتروني:</strong> {user.email}</p>
                    <p><strong>تاريخ التسجيل:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
                    <p><strong>عدد الطلبات:</strong> {user.orderCount}</p>
                </div>
            ),
        });
    };

    return (
        <>
            <Helmet>
                <title>إدارة المستخدمين - المسؤول</title>
            </Helmet>
            <div>
                <h1 className="text-3xl font-bold mb-6">إدارة المستخدمين</h1>
                
                <div className="mb-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
                    <div className="relative">
                         <input
                            type="text"
                            placeholder="ابحث عن مستخدمين بالاسم أو البريد الإلكتروني..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border"
                        />
                        <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    </div>
                </div>

                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
                    <table className="w-full text-sm text-right text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-6 py-3">المعرف</th>
                                <th scope="col" className="px-6 py-3">الاسم</th>
                                <th scope="col" className="px-6 py-3">البريد الإلكتروني</th>
                                <th scope="col" className="px-6 py-3">تاريخ التسجيل</th>
                                <th scope="col" className="px-6 py-3">الطلبات</th>
                                <th scope="col" className="px-6 py-3">الإجراءات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map(user => (
                                <tr key={user.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-6 py-4 font-mono text-xs">{user.id}</td>
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{user.name}</td>
                                    <td className="px-6 py-4">{user.email}</td>
                                    <td className="px-6 py-4">{new Date(user.createdAt).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 text-center">{user.orderCount}</td>
                                    <td className="px-6 py-4">
                                        <Button variant="ghost" size="sm" onClick={() => viewUserDetails(user)}>
                                            <Eye className="w-4 h-4 ml-1" />
                                            عرض
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                 {filteredUsers.length === 0 && (
                    <div className="text-center py-10 bg-white dark:bg-gray-800 rounded-b-lg">
                        <p>لم يتم العثور على مستخدمين.</p>
                    </div>
                )}
            </div>
        </>
    );
};

export default AdminUsersPage;
