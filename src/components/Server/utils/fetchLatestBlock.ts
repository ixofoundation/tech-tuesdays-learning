import { getQueryClient } from "./getQueryClient";

type BlockResponse = {
  height: string;
  time: string;
  num_txs: number | string;
};

const ERROR_RESPONSE: BlockResponse = {
  height: "Error fetching",
  time: "Error fetching",
  num_txs: "Error fetching",
};

export async function fetchLatestBlockHTTP(): Promise<BlockResponse> {
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_IXO_RPC_URL}/block`,
      {
        next: { revalidate: 30 },
      }
    );

    if (!response.ok) {
      throw new Error("Failed to fetch latest block using HTTP");
    }

    const data = await response.json();
    return {
      height: data.result.block.header.height,
      time: data.result.block.header.time,
      num_txs: data.result.block.data.txs?.length ?? 0,
    };
  } catch (error) {
    console.error("Error fetching latest block using HTTP:", error);
    return ERROR_RESPONSE;
  }
}

export async function fetchLatestBlockQuery(): Promise<BlockResponse> {
  try {
    const queryClient = await getQueryClient();
    const latestBlock =
      await queryClient.cosmos.base.tendermint.v1beta1.getLatestBlock();

    return {
      height: latestBlock.block?.header?.height?.toString() ?? "Unknown",
      time: latestBlock.block?.header?.time?.toString() ?? "Unknown",
      num_txs: latestBlock.block?.data?.txs?.length ?? 0,
    };
  } catch (error) {
    console.error("Error fetching latest block using QueryClient:", error);
    return ERROR_RESPONSE;
  }
}
