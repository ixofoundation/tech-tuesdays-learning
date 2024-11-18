"use client";

import { QueryButton, ResultDisplay } from "../Server";
import { AutoRefreshBlockHeight } from "./components";
import { useQueryData } from "./hooks";
import useKeplr from "./hooks/useKeplr";

export const Client = () => {
  const chainStatus = useQueryData("status");
  const blockHeight = useQueryData("block");
  const validators = useQueryData("validators");
  const netInfo = useQueryData("net_info");
  const { connectKeplr } = useKeplr();

  return (
    <main className="flex flex-col items-center gap-8">
      <section className="text-center w-full max-w-4xl">
        <h2 className="text-xl font-bold mb-4">Client-Side</h2>
        <AutoRefreshBlockHeight />
      </section>
      <section className="text-center w-full max-w-4xl">
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <QueryButton
            onClick={chainStatus.fetchData}
            label="GET Chain Status"
          />
          <QueryButton
            onClick={blockHeight.fetchData}
            label="GET Latest Block"
          />
          <QueryButton onClick={validators.fetchData} label="GET Validators" />
          <QueryButton onClick={netInfo.fetchData} label="GET Network Info" />
          <QueryButton onClick={connectKeplr} label="Connect Keplr" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          <ResultDisplay
            title="Chain Status"
            data={chainStatus.data}
            show={chainStatus.show}
          />
          <ResultDisplay
            title="Latest Block"
            data={blockHeight.data}
            show={blockHeight.show}
          />
          <ResultDisplay
            title="Validators"
            data={validators.data}
            show={validators.show}
          />
          <ResultDisplay
            title="Network Info"
            data={netInfo.data}
            show={netInfo.show}
          />
        </div>
      </section>
    </main>
  );
};
