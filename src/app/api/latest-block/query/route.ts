import { fetchLatestBlockQuery } from "@/components/Server/utils/fetchLatestBlock";
import { QueryAPIResponse } from "@/types/block";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [queryData] = await Promise.all([fetchLatestBlockQuery()]);
    const response: QueryAPIResponse = {
      query: {
        height: queryData.height,
        time: queryData.time,
        num_txs: queryData.num_txs,
      },
    };
    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch query data" },
      { status: 500 }
    );
  }
}
