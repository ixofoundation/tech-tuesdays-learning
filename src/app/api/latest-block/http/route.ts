import { fetchLatestBlockHTTP } from "@/components/Server/utils/fetchLatestBlock";
import { HTTPAPIResponse } from "@/types/block";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [httpData] = await Promise.all([fetchLatestBlockHTTP()]);
    const response: HTTPAPIResponse = {
      http: {
        height: httpData.height,
        time: httpData.time,
        num_txs: httpData.num_txs,
      },
    };
    return NextResponse.json(response);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch HTTP data" },
      { status: 500 }
    );
  }
}
