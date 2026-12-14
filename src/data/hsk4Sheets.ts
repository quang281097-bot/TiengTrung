// Kích thước gốc theo pixel. Mỗi hàng gồm mép dưới và vị trí các đường chia dọc.
export const hsk4Sheets = {
  cast: { width: 1254, rows: [[314, 314, 627, 941], [627, 314, 627, 941], [941, 314, 627, 941], [1254, 314, 627, 941]] },
  'campus': { width: 1254, rows: [[417, 628], [835, 628], [1254, 627]] },
  'payment': { width: 1254, rows: [[417, 626], [836, 627], [1254, 627]] },
  'helping': { width: 1254, rows: [[417, 627], [835, 627], [1254, 627]] },
  'health': { width: 1254, rows: [[417, 627], [835, 627], [1254, 627]] },
  'work': { width: 1254, rows: [[417, 627], [835, 627], [1254, 627]] },
  'love': { width: 1254, rows: [[417, 627], [835, 627], [1254, 627]] },
  'climate': { width: 1254, rows: [[417, 627], [786, 627], [1254, 627]] },
  'family': { width: 1254, rows: [[418, 627], [835, 627], [1254, 627]] },
  'festivals': { width: 1254, rows: [[417, 627], [835, 627], [1254, 627]] },
  'plans': { width: 1254, rows: [[417, 627], [835, 627], [1254, 627]] },
  'technology': { width: 1254, rows: [[417, 627], [836, 627], [1254, 627]] },
  'arts': { width: 1254, rows: [[418, 627], [835, 627], [1254, 627]] },
  'travel': { width: 1254, rows: [[418, 627], [835, 627], [1254, 627]] },
  'career': { width: 1254, rows: [[417, 628], [835, 628], [1254, 628]] },
  'friends': { width: 1254, rows: [[417, 627], [835, 627], [1254, 627]] },
} satisfies Record<string, { width: number; rows: number[][] }>;
