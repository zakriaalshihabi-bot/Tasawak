
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabaseClient';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/components/ui/use-toast';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Save, KeyRound, RefreshCw } from 'lucide-react';

const AdminSettingsPage = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [exchangeRate, setExchangeRate] = useState('');
  const [currentRate, setCurrentRate] = useState('');
  const [loadingRate, setLoadingRate] = useState(true);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isUpdatingRate, setIsUpdatingRate] = useState(false);

  const fetchExchangeRate = async () => {
    setLoadingRate(true);
    const { data, error } = await supabase
      .from('exchange_rates')
      .select('rate')
      .eq('currency_from', 'USD')
      .eq('currency_to', 'SYP')
      .single();

    if (error) {
      toast({ title: 'خطأ', description: 'فشل في جلب سعر الصرف الحالي.', variant: 'destructive' });
    } else if (data) {
      setCurrentRate(data.rate);
      setExchangeRate(data.rate);
    }
    setLoadingRate(false);
  };

  useEffect(() => {
    fetchExchangeRate();
  }, [toast]);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast({ title: 'خطأ', description: 'كلمات المرور الجديدة غير متطابقة.', variant: 'destructive' });
      return;
    }
    if (newPassword.length < 6) {
      toast({ title: 'خطأ', description: 'يجب أن تكون كلمة المرور الجديدة 6 أحرف على الأقل.', variant: 'destructive' });
      return;
    }
    if (!currentPassword) {
      toast({ title: 'خطأ', description: 'الرجاء إدخال كلمة المرور الحالية.', variant: 'destructive' });
      return;
    }

    setIsChangingPassword(true);

    // Verify current password by trying to sign in
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: currentPassword,
    });

    if (signInError) {
      toast({ title: 'خطأ', description: 'كلمة المرور الحالية غير صحيحة.', variant: 'destructive' });
      setIsChangingPassword(false);
      return;
    }

    // If verification is successful, update the password
    const { error: updateError } = await supabase.auth.updateUser({ password: newPassword });

    if (updateError) {
      toast({ title: 'خطأ', description: `فشل تحديث كلمة المرور: ${updateError.message}`, variant: 'destructive' });
    } else {
      toast({ title: 'نجاح', description: 'تم تغيير كلمة المرور بنجاح.' });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    }
    setIsChangingPassword(false);
  };

  const handleUpdateExchangeRate = async (e) => {
    e.preventDefault();
    const rateValue = parseFloat(exchangeRate);
    if (!exchangeRate || isNaN(rateValue) || rateValue <= 0) {
      toast({ title: 'خطأ', description: 'الرجاء إدخال سعر صرف صالح وأكبر من صفر.', variant: 'destructive' });
      return;
    }
    setIsUpdatingRate(true);
    const { error } = await supabase
      .from('exchange_rates')
      .update({ rate: rateValue, updated_at: new Date().toISOString() })
      .eq('currency_from', 'USD')
      .eq('currency_to', 'SYP');

    if (error) {
      toast({ title: 'خطأ', description: 'فشل تحديث سعر الصرف.', variant: 'destructive' });
    } else {
      toast({ title: 'نجاح', description: 'تم تحديث سعر الصرف بنجاح.' });
      await fetchExchangeRate();
    }
    setIsUpdatingRate(false);
  };

  return (
    <>
      <Helmet>
        <title>الإعدادات - المسؤول</title>
      </Helmet>
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6 text-right">الإعدادات</h1>
        
        <div className="space-y-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-right flex items-center justify-end gap-2"><KeyRound /> تغيير كلمة المرور</h2>
            <form onSubmit={handleChangePassword} className="space-y-4 max-w-md ml-auto text-right">
              <div>
                <Label htmlFor="currentPassword">كلمة المرور الحالية</Label>
                <Input type="password" id="currentPassword" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="newPassword">كلمة المرور الجديدة</Label>
                <Input type="password" id="newPassword" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
              </div>
              <div>
                <Label htmlFor="confirmPassword">تأكيد كلمة المرور الجديدة</Label>
                <Input type="password" id="confirmPassword" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
              </div>
              <Button type="submit" disabled={isChangingPassword}>
                {isChangingPassword ? <><RefreshCw className="ml-2 h-4 w-4 animate-spin" /> جاري التغيير...</> : <><Save className="ml-2 h-4 w-4" /> تغيير كلمة المرور</>}
              </Button>
            </form>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4 text-right">إعدادات سعر الصرف</h2>
            <div className="max-w-md ml-auto text-right">
              <div className="mb-4">
                <p className="text-gray-600 dark:text-gray-400">سعر الصرف الحالي (USD إلى SYP):</p>
                {loadingRate ? <p>جاري التحميل...</p> : <p className="text-xl font-bold">{parseFloat(currentRate).toLocaleString('ar-SY')} ل.س</p>}
              </div>
              <form onSubmit={handleUpdateExchangeRate} className="space-y-4">
                <div>
                  <Label htmlFor="exchangeRate">سعر الصرف الجديد (1 دولار أمريكي = ؟ ل.س)</Label>
                  <Input type="number" id="exchangeRate" step="any" value={exchangeRate} onChange={(e) => setExchangeRate(e.target.value)} required dir="ltr" className="text-left" />
                </div>
                <Button type="submit" disabled={isUpdatingRate}>
                  {isUpdatingRate ? <><RefreshCw className="ml-2 h-4 w-4 animate-spin" /> جاري التحديث...</> : <><Save className="ml-2 h-4 w-4" /> تحديث السعر</>}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default AdminSettingsPage;
