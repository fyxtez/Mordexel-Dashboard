import SymbolModels from "@/pages/SymbolModels";
import type { SymbolModelTimeframe, SymbolModelRow, SymbolModelBlock } from "@/types/symbol-model-comparison";

function r(model: string, label: string, total: number, resolved: number, unresolved: number, wins: number, losses: number, wr: number, totalR: number, avgRes: number, avgAll: number): SymbolModelRow {
  return { model: model as any, model_label: label, total, resolved, unresolved, wins, losses, wr_pct: wr, total_r: totalR, avg_r_resolved: avgRes, avg_r_all: avgAll };
}

function sym(symbol: string, rows: SymbolModelRow[]): SymbolModelBlock {
  return { symbol, rows };
}

const MOCK: SymbolModelTimeframe[] = [
  {
    timeframe: "30m",
    symbols: [
      sym("ADAUSDT", [
        r("tp1_first", "TP1-first", 33, 33, 0, 28, 5, 84.85, 9.0, 0.273, 0.273),
        r("ladder_333", "Ladder 33/33/33", 33, 33, 0, 28, 5, 84.85, 16.667, 0.505, 0.505),
        r("tp2_first", "TP2-first", 33, 29, 4, 24, 5, 82.76, 19.0, 0.655, 0.576),
        r("tp2_tp3_split", "TP2/TP3 Split", 33, 29, 4, 24, 5, 82.76, 20.5, 0.707, 0.621),
      ]),
      sym("TRXUSDT", [
        r("tp1_first", "TP1-first", 39, 39, 0, 30, 9, 76.92, 6.0, 0.154, 0.154),
        r("ladder_333", "Ladder 33/33/33", 39, 39, 0, 30, 9, 76.92, 15.334, 0.393, 0.393),
        r("tp2_first", "TP2-first", 39, 34, 5, 25, 9, 73.53, 16.0, 0.471, 0.410),
        r("tp2_tp3_split", "TP2/TP3 Split", 39, 34, 5, 25, 9, 73.53, 20.0, 0.588, 0.513),
      ]),
      sym("SOLUSDT", [
        r("tp1_first", "TP1-first", 35, 34, 1, 29, 5, 85.29, 9.5, 0.279, 0.271),
        r("ladder_333", "Ladder 33/33/33", 35, 34, 1, 29, 5, 85.29, 13.667, 0.402, 0.390),
        r("tp2_first", "TP2-first", 35, 24, 11, 19, 5, 79.17, 14.0, 0.583, 0.400),
        r("tp2_tp3_split", "TP2/TP3 Split", 35, 24, 11, 19, 5, 79.17, 15.75, 0.656, 0.450),
      ]),
      sym("XRPUSDT", [
        r("tp1_first", "TP1-first", 39, 38, 1, 31, 7, 81.58, 8.5, 0.224, 0.218),
        r("ladder_333", "Ladder 33/33/33", 39, 38, 1, 31, 7, 81.58, 14.5, 0.382, 0.372),
        r("tp2_first", "TP2-first", 39, 29, 10, 22, 7, 75.86, 15.0, 0.517, 0.385),
        r("tp2_tp3_split", "TP2/TP3 Split", 39, 29, 10, 22, 7, 75.86, 17.5, 0.603, 0.449),
      ]),
      sym("BNBUSDT", [
        r("tp1_first", "TP1-first", 32, 30, 2, 22, 8, 73.33, 3.0, 0.100, 0.094),
        r("ladder_333", "Ladder 33/33/33", 32, 30, 2, 22, 8, 73.33, 8.667, 0.289, 0.271),
        r("tp2_first", "TP2-first", 32, 26, 6, 18, 8, 69.23, 10.0, 0.385, 0.312),
        r("tp2_tp3_split", "TP2/TP3 Split", 32, 26, 6, 18, 8, 69.23, 11.5, 0.442, 0.359),
      ]),
      sym("ETHUSDT", [
        r("tp1_first", "TP1-first", 38, 35, 3, 25, 10, 71.43, 2.5, 0.071, 0.066),
        r("ladder_333", "Ladder 33/33/33", 38, 35, 3, 25, 10, 71.43, 7.167, 0.205, 0.189),
        r("tp2_first", "TP2-first", 38, 28, 10, 18, 10, 64.29, 8.0, 0.286, 0.211),
        r("tp2_tp3_split", "TP2/TP3 Split", 38, 28, 10, 18, 10, 64.29, 9.5, 0.339, 0.250),
      ]),
      sym("BTCUSDT", [
        r("tp1_first", "TP1-first", 37, 36, 1, 24, 12, 66.67, 0.0, 0.0, 0.0),
        r("ladder_333", "Ladder 33/33/33", 37, 36, 1, 24, 12, 66.67, 3.667, 0.102, 0.099),
        r("tp2_first", "TP2-first", 37, 26, 11, 14, 12, 53.85, 2.0, 0.077, 0.054),
        r("tp2_tp3_split", "TP2/TP3 Split", 37, 26, 11, 14, 12, 53.85, 5.5, 0.212, 0.149),
      ]),
    ],
  },
  {
    timeframe: "1h",
    symbols: [
      sym("ETHUSDT", [
        r("tp1_first", "TP1-first", 14, 13, 1, 11, 2, 84.62, 3.5, 0.269, 0.250),
        r("ladder_333", "Ladder 33/33/33", 14, 13, 1, 11, 2, 84.62, 5.667, 0.436, 0.405),
        r("tp2_first", "TP2-first", 14, 9, 5, 7, 2, 77.78, 5.0, 0.556, 0.357),
        r("tp2_tp3_split", "TP2/TP3 Split", 14, 9, 5, 7, 2, 77.78, 6.75, 0.750, 0.482),
      ]),
      sym("SOLUSDT", [
        r("tp1_first", "TP1-first", 18, 18, 0, 14, 4, 77.78, 3.0, 0.167, 0.167),
        r("ladder_333", "Ladder 33/33/33", 18, 18, 0, 14, 4, 77.78, 6.167, 0.343, 0.343),
        r("tp2_first", "TP2-first", 18, 14, 4, 10, 4, 71.43, 6.0, 0.429, 0.333),
        r("tp2_tp3_split", "TP2/TP3 Split", 18, 14, 4, 10, 4, 71.43, 7.75, 0.554, 0.431),
      ]),
      sym("TRXUSDT", [
        r("tp1_first", "TP1-first", 24, 24, 0, 19, 5, 79.17, 4.5, 0.188, 0.188),
        r("ladder_333", "Ladder 33/33/33", 24, 24, 0, 19, 5, 79.17, 6.667, 0.278, 0.278),
        r("tp2_first", "TP2-first", 24, 20, 4, 15, 5, 75.0, 10.0, 0.500, 0.417),
        r("tp2_tp3_split", "TP2/TP3 Split", 24, 20, 4, 15, 5, 75.0, 7.75, 0.388, 0.323),
      ]),
      sym("BNBUSDT", [
        r("tp1_first", "TP1-first", 17, 17, 0, 11, 6, 64.71, -0.5, -0.029, -0.029),
        r("ladder_333", "Ladder 33/33/33", 17, 17, 0, 11, 6, 64.71, 3.667, 0.216, 0.216),
        r("tp2_first", "TP2-first", 17, 16, 1, 10, 6, 62.5, 4.0, 0.250, 0.235),
        r("tp2_tp3_split", "TP2/TP3 Split", 17, 16, 1, 10, 6, 62.5, 5.75, 0.359, 0.338),
      ]),
      sym("BTCUSDT", [
        r("tp1_first", "TP1-first", 18, 17, 1, 13, 4, 76.47, 2.5, 0.147, 0.139),
        r("ladder_333", "Ladder 33/33/33", 18, 17, 1, 13, 4, 76.47, 4.667, 0.275, 0.259),
        r("tp2_first", "TP2-first", 18, 13, 5, 9, 4, 69.23, 5.0, 0.385, 0.278),
        r("tp2_tp3_split", "TP2/TP3 Split", 18, 13, 5, 9, 4, 69.23, 5.75, 0.442, 0.319),
      ]),
      sym("XRPUSDT", [
        r("tp1_first", "TP1-first", 18, 18, 0, 11, 7, 61.11, -1.5, -0.083, -0.083),
        r("ladder_333", "Ladder 33/33/33", 18, 18, 0, 11, 7, 61.11, 0.5, 0.028, 0.028),
        r("tp2_first", "TP2-first", 18, 15, 3, 8, 7, 53.33, 1.0, 0.067, 0.056),
        r("tp2_tp3_split", "TP2/TP3 Split", 18, 15, 3, 8, 7, 53.33, 1.5, 0.100, 0.083),
      ]),
      sym("ADAUSDT", [
        r("tp1_first", "TP1-first", 24, 24, 0, 15, 9, 62.5, -1.5, -0.062, -0.062),
        r("ladder_333", "Ladder 33/33/33", 24, 24, 0, 15, 9, 62.5, 0.0, 0.0, 0.0),
        r("tp2_first", "TP2-first", 24, 18, 6, 9, 9, 50.0, 0.0, 0.0, 0.0),
        r("tp2_tp3_split", "TP2/TP3 Split", 24, 18, 6, 9, 9, 50.0, 0.75, 0.042, 0.031),
      ]),
    ],
  },
];

export default function SymbolModelsPage() {
  return <SymbolModels initialData={MOCK} />;
}