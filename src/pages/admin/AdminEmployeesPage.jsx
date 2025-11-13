
import React from 'react';
import { Helmet } from 'react-helmet';
import { useToast } from '@/components/ui/use-toast';

const AdminEmployeesPage = () => {
  const { toast } = useToast();

  const showToast = () => {
    toast({
      title: '🚧 هذه الميزة قيد الإنشاء!',
      description: 'لا تقلق! يمكنك طلبها في رسالتك التالية! 🚀',
    });
  };

  return (
    <>
      <Helmet>
        <title>إدارة الموظفين - المسؤول</title>
      </Helmet>
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold mb-6 text-right">إدارة الموظفين</h1>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <p className="text-center text-lg text-gray-600 dark:text-gray-300">
            ميزة إدارة الموظفين قيد التطوير.
          </p>
          <div className="flex justify-center mt-4">
            <button 
              onClick={showToast}
              className="bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-700 transition duration-300"
            >
              طلب الميزة
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminEmployeesPage;
