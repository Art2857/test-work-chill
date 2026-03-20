import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SubscriptionContextType {
  isSubscribed: boolean;
  subscribe: () => Promise<void>;
  restore: () => Promise<void>;
}

const SubscriptionContext = createContext<SubscriptionContextType>({
  isSubscribed: false,
  subscribe: async () => {},
  restore: async () => {},
});

export const useSubscription = () => useContext(SubscriptionContext);

const STORAGE_KEY = 'zenpulse_subscribed';

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((value) => {
      if (value === 'true') setIsSubscribed(true);
    });
  }, []);

  const subscribe = useCallback(async () => {
    await AsyncStorage.setItem(STORAGE_KEY, 'true');
    setIsSubscribed(true);
  }, []);

  const restore = useCallback(async () => {
    const value = await AsyncStorage.getItem(STORAGE_KEY);
    if (value === 'true') setIsSubscribed(true);
  }, []);

  return (
    <SubscriptionContext.Provider value={{ isSubscribed, subscribe, restore }}>
      {children}
    </SubscriptionContext.Provider>
  );
}
