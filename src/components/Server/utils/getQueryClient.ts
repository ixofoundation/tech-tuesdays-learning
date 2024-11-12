import { createQueryClient } from "@ixo/impactxclient-sdk/";

let queryClientInstance: ReturnType<typeof createQueryClient> | null = null;

export const getQueryClient = () => {
  if (queryClientInstance) return queryClientInstance;
  
  if (!process.env.NEXT_PUBLIC_IXO_RPC_URL) {
    throw new Error('NEXT_PUBLIC_IXO_RPC_URL environment variable is not defined');
  }
  
  queryClientInstance = createQueryClient(process.env.NEXT_PUBLIC_IXO_RPC_URL);
  return queryClientInstance;
};
