// No 'use client' - this is a Server Component
import { ServerDataCard } from './components/ServerDataCard';
import { fetchChainStatus, fetchLatestBlockHTTP, fetchLatestBlockQuery } from './utils';

export async function Server() {
  const [chainStatus, initialBlockHTTP, initialBlockQuery ] = await Promise.all([
    fetchChainStatus(),
    fetchLatestBlockHTTP(),
    fetchLatestBlockQuery(),
  ]);

  // console.log("chainStatus", chainStatus);
  
  return (
      <main className="flex flex-col items-center gap-8">
        <section className="text-center w-full max-w-4xl">
      <h2 className="text-xl font-bold mb-4">Server-Side</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
        <ServerDataCard 
          title="Chain ID" 
          data={chainStatus.node_info.network} 
        />
        <ServerDataCard 
          title="Block Height (HTTP)" 
          data={initialBlockHTTP.height} 
        />
        <ServerDataCard 
          title="Block Height (QueryClient)" 
          data={initialBlockQuery.height} 
        />
      </div>
        </section>
      </main>
  );
} 