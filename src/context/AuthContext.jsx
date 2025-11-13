
import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/supabaseClient';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [session, setSession] = useState(null);
  const { toast } = useToast();

  const checkAdminRole = async (user) => {
    if (!user) {
      setIsAdmin(false);
      return false;
    }
    const { data, error } = await supabase
      .from('employees')
      .select('role')
      .eq('user_id', user.id)
      .single();

    if (error && error.code !== 'PGRST116') { // PGRST116 = no rows found
        console.error("Error checking admin role:", error);
    }

    if (data && data.role === 'admin') {
      setIsAdmin(true);
      return true;
    } else {
      setIsAdmin(false);
      return false;
    }
  };

  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        const currentUser = session?.user;
        setUser(currentUser ?? null);
        if (currentUser) {
          await checkAdminRole(currentUser);
        } else {
          setIsAdmin(false);
        }
      }
    );
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const login = async (email, password) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      toast({ title: "فشل تسجيل الدخول", description: "البريد الإلكتروني أو كلمة المرور غير صحيحة.", variant: "destructive" });
      return false;
    }
    toast({ title: "تم تسجيل الدخول بنجاح", description: `مرحباً بعودتك!` });
    return true;
  };

  const register = async (email, password, name) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
        }
      }
    });
    if (error) {
      toast({ title: "فشل التسجيل", description: error.message, variant: "destructive" });
      return false;
    }
    if(data.user) {
        toast({ title: "تم التسجيل بنجاح", description: `أهلاً بك في تسوق، ${name}!` });
        return true;
    }
    return false;
  };

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setIsAdmin(false);
    toast({ title: "تم تسجيل الخروج", description: "لقد قمت بتسجيل الخروج بنجاح." });
  };

  const adminLogin = async (email, password) => {
    const { data: loginData, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      toast({ title: "فشل تسجيل دخول المسؤول", description: "بيانات الاعتماد غير صالحة.", variant: "destructive" });
      return false;
    }
    const isAdminUser = await checkAdminRole(loginData.user);
    if (!isAdminUser) {
        await logout();
        toast({ title: "فشل تسجيل دخول المسؤول", description: "ليس لديك صلاحيات المسؤول.", variant: "destructive" });
        return false;
    }
    toast({ title: "تم تسجيل دخول المسؤول بنجاح", description: "مرحباً بعودتك أيها المدير!" });
    return true;
  };

  const addOrder = (orderData) => {
    const newOrder = {
      id: `TASAWAK-${Date.now()}`,
      userId: user?.id || 'GUEST',
      ...orderData,
      createdAt: new Date().toISOString(),
      status: 'Processing',
      paymentStatus: orderData.paymentMethod === 'cod' ? 'Unpaid' : 'Paid',
    };
    const allOrders = JSON.parse(localStorage.getItem('orders')) || [];
    allOrders.push(newOrder);
    localStorage.setItem('orders', JSON.stringify(allOrders));
    return newOrder;
  };
  
  const getAllUsers = async () => {
    // This should fetch from supabase, but using local for now as per original code
    return JSON.parse(localStorage.getItem('users')) || [];
  }
  const getAllOrders = () => JSON.parse(localStorage.getItem('orders')) || [];
  const updateOrderStatus = (orderId, newStatus) => {
    let allOrders = getAllOrders();
    const orderIndex = allOrders.findIndex(o => o.id === orderId);
    if(orderIndex !== -1) {
        allOrders[orderIndex].status = newStatus;
        localStorage.setItem('orders', JSON.stringify(allOrders));
        toast({ title: "تم تحديث حالة الطلب" });
        return true;
    }
    return false;
  };
  const getUserOrders = (userId) => getAllOrders().filter(order => order.userId === userId);
  const findOrder = (orderId, contact) => getAllOrders().find(o => o.id.toLowerCase() === orderId.toLowerCase() && (o.contactDetails.email.toLowerCase() === contact.toLowerCase() || o.contactDetails.phone === contact));
  const getOrderById = (orderId) => getAllOrders().find(order => order.id === orderId);

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        login,
        register,
        logout,
        adminLogin,
        isAuthenticated: !!user,
        isAdmin,
        addOrder,
        getUserOrders,
        findOrder,
        getOrderById,
        getAllUsers,
        getAllOrders,
        updateOrderStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
