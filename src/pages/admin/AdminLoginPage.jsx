
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabaseClient';

const AdminLoginPage = () => {
    const [email, setEmail] = useState('admin@tasawak.sy');
    const [password, setPassword] = useState('Tasawak@2024');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { adminLogin } = useAuth();
    const navigate = useNavigate();

    // This useEffect hook will run once on component mount to ensure the admin user is set up.
    useEffect(() => {
        const setupAdmin = async () => {
            try {
                const { error } = await supabase.functions.invoke('create-admin-user');
                if (error) {
                    console.error('Failed to setup admin user:', error.message);
                } else {
                    console.log('Admin user setup verified/completed.');
                }
            } catch (e) {
                console.error('Error invoking admin setup function:', e.message);
            }
        };
        setupAdmin();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        const success = await adminLogin(email, password);
        if (success) {
            navigate('/admin/dashboard');
        } else {
            setError('بيانات الاعتماد غير صالحة. الرجاء المحاولة مرة أخرى.');
        }
        setIsLoading(false);
    };

    return (
        <>
            <Helmet>
                <title>تسجيل دخول المسؤول - تسوق</title>
                <meta name="description" content="صفحة تسجيل الدخول للوصول إلى لوحة تحكم المسؤول." />
            </Helmet>
            <div className="flex items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-900">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md p-8 space-y-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg"
                >
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">تسجيل دخول المسؤول</h1>
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">أدخل بيانات الاعتماد الخاصة بك للوصول إلى لوحة التحكم.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <Label htmlFor="email">البريد الإلكتروني</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div>
                            <Label htmlFor="password">كلمة المرور</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        {error && <p className="text-sm text-red-500">{error}</p>}
                        <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                            {isLoading ? 'جاري تسجيل الدخول...' : 'تسجيل الدخول'}
                        </Button>
                    </form>
                </motion.div>
            </div>
        </>
    );
};

export default AdminLoginPage;
