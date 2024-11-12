'use client';

import { useState, useEffect } from 'react';
import { ServerDataCard } from '../../Server/components/ServerDataCard';

export function AutoRefreshBlockHeight() {
  const [blockDataHTTP, setBlockDataHTTP] = useState<any>(null);
  const [blockDataQuery, setBlockDataQuery] = useState<any>(null);

  useEffect(() => {
    fetchBlockHTTP();
    fetchBlockQuery();
    const interval = setInterval(fetchBlockHTTP, +(process.env.NEXT_PUBLIC_AUTO_REFRESH_INTERVAL ?? '60000'));
    const intervalQuery = setInterval(fetchBlockQuery, +(process.env.NEXT_PUBLIC_AUTO_REFRESH_INTERVAL ?? '60000'));
    return () => {
      clearInterval(interval);
      clearInterval(intervalQuery);
    };
  }, []);

  async function fetchBlockHTTP() {
    try {
      const response = await fetch('/api/latest-block/http');
      const data = await response.json();
      setBlockDataHTTP(data);
    } catch (error) {
      console.error('Error fetching HTTP block:', error);
    }
  }

  async function fetchBlockQuery() {
    try {
      const response = await fetch('/api/latest-block/query');
      const data = await response.json();
      setBlockDataQuery(data);
    } catch (error) {
      console.error('Error fetching query block:', error);
    }
  }

  return (
    <>
      <ServerDataCard 
        title="Auto-refresh Height (HTTP)" 
        data={blockDataHTTP?.http?.height ?? 'Loading...'} 
      />
      <ServerDataCard 
        title="Auto-refresh Height (QueryClient)" 
        data={blockDataQuery?.query?.height ?? 'Loading...'} 
      />
    </>
  );
} 