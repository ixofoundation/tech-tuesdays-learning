//block.ts
export type BlockResponse = {
  height: string;
  time: string;
  num_txs: number | string;
};

export type HTTPAPIResponse = {
  http: BlockResponse;
};

export type QueryAPIResponse = {
  query: BlockResponse;
};

export const ERROR_RESPONSE: BlockResponse = {
  height: "Error fetching",
  time: "Error fetching",
  num_txs: "Error fetching",
};
