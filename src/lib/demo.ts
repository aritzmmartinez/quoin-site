export const demo = {
  netWorth: 17304.82,
  cost: 15800,
  gain: 1504.82,
  realized: 1284.6,
  taxEstimate: 244.07,
  unpriced: 2,
  // Equities, crypto, bonds, commodities, unclassified.
  allocation: [0.66, 0.17, 0.08, 0.06, 0.03],
  chart: {
    value:
      "0,86 14,84 28,80 42,81 56,76 70,74 84,70 98,72 112,64 126,62 140,58 154,60 168,50 182,52 196,44 210,46 224,38 238,34 252,37 266,28 280,26 294,22 308,25 322,16 342,12",
    invested: "M0 84H40V78H80V72H120V66H160V60H200V54H240V48H280V42H342",
  },
  holdings: [
    { value: 8652.41, change: 0.156, mark: "fund" },
    { value: 2249.63, change: 0.403, mark: "stock" },
  ],
  taxRows: [842.1, 454.8, -12.3, -310.4],
  savingsBase: 1284.6,
  taxDue: 244.07,
} as const;
