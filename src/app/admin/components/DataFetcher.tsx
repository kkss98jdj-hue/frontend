"use client";

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';

export function DataFetcher({
  fetchFunction,
  onData,
  onError,
}: {
  fetchFunction: (token: string) => Promise<any>;
  onData: (data: any) => void;
  onError?: (error: Error) => void;
}) {
  const { token, isLoading } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        console.log('Fetching data with token:', token.substring(0, 20) + '...');
        const data = await fetchFunction(token);
        console.log('Data fetched:', data);
        onData(data);
      } catch (error) {
        console.error('Fetch error:', error);
        if (onError) onError(error as Error);
      } finally {
        setLoading(false);
      }
    };

    if (!isLoading && token) {
      fetchData();
    } else if (!isLoading && !token) {
      setLoading(false);
    }
  }, [token, isLoading, fetchFunction, onData, onError]);

  return null;
}