
import { supabase } from '@/lib/supabaseClient';

export const sendOrderNotifications = async (order, exchangeRate) => {
  try {
    const { data, error } = await supabase.functions.invoke('send-email-notification', {
      body: JSON.stringify({ order, exchangeRate }),
    });

    if (error) throw new Error(`Email notification failed: ${error.message}`);
    console.log('Email notification sent:', data);
  } catch (e) {
    console.error(e);
  }

  try {
    const { data, error } = await supabase.functions.invoke('send-sms-notification', {
      body: JSON.stringify({ order, exchangeRate }),
    });
    
    if (error) throw new Error(`SMS notification failed: ${error.message}`);
    console.log('SMS notification sent:', data);
  } catch (e) {
    console.error(e);
  }
};
