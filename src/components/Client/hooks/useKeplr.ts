"use client";

declare global {
  interface Window {
    keplr?: any;
    getOfflineSigner?: any;
  }
}

const ixoChain = {
  chainId: "pandora-8",
  chainName: "impacthubtestnet",
  rpc: "https://rpc.testnet.ixo.earth",
  rest: "https://testnet.ixo.earth/rest",
  bip44: {
    coinType: 118,
  },
  bech32Config: {
    bech32PrefixAccAddr: "ixo",
    bech32PrefixAccPub: "ixo" + "pub",
    bech32PrefixValAddr: "ixo" + "valoper",
    bech32PrefixValPub: "ixo" + "valoperpub",
    bech32PrefixConsAddr: "ixo" + "valcons",
    bech32PrefixConsPub: "ixo" + "valconspub",
  },
  currencies: [
    {
      coinDenom: "IXO",
      coinMinimalDenom: "uixo",
      coinDecimals: 6,
      coinGeckoId: "ixo",
    },
  ],
  feeCurrencies: [
    {
      coinDenom: "IXO",
      coinMinimalDenom: "uixo",
      coinDecimals: 6,
      coinGeckoId: "ixo",
    },
  ],
  stakeCurrency: {
    coinDenom: "IXO",
    coinMinimalDenom: "uixo",
    coinDecimals: 6,
    coinGeckoId: "ixo",
  },
  gasPriceStep: {
    low: 0.015,
    average: 0.025,
    high: 0.04,
  },
  features: ["stargate"],
};

export default function useKeplr() {
  const getKeplr = async () => {
    try {
      if (typeof window !== `undefined`) {
        if (
          window.getOfflineSigner &&
          window.keplr &&
          window.keplr.experimentalSuggestChain
        ) {
          return window.keplr;
        }
      }
      return undefined;
    } catch (e) {
      return undefined;
    }
  };

  const connectKeplr = async () => {
    const keplr = await getKeplr();
    if (!keplr) {
      throw new Error("Keplr not found");
    }
    await keplr.experimentalSuggestChain(ixoChain);
    await keplr.enable(ixoChain.chainId);
  };

  return { connectKeplr };
}
