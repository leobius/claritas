import type { ArtLight } from './luzes'

export const STATION_LIGHTS: Readonly<Record<string, ArtLight>> = {
  'estacao-01': { foco: [50, 22], luz: ['#f6e4c1', '#eddaca', '#f0dbc7'] },
  'estacao-02': { foco: [63, 62], luz: ['#ecdecb', '#edd2ca', '#c2e4f4'] },
  'estacao-03': { foco: [64, 68], luz: ['#f6dac1', '#f6e2c1', '#f3d4c3'] },
  'estacao-04': { foco: [58, 42], luz: ['#efd6c7', '#f1e2c5', '#f2dbc5'] },
  'estacao-05': { foco: [68, 46], luz: ['#ecd8cb', '#ecd3ca', '#ebd6cb'] },
  'estacao-06': { foco: [26, 38], luz: ['#ecddca', '#ebd4cb', '#ebdbcb'] },
  'estacao-07': { foco: [72, 66], luz: ['#f6dfc1', '#f1e2c5', '#f6dfc1'] },
  'estacao-08': { foco: [36, 48], luz: ['#f2d3c5', '#ebe0cb', '#f0e2c6'] },
  'estacao-09': { foco: [60, 74], luz: ['#ebdccb', '#ece0cb', '#efdec8'] },
  'estacao-10': { foco: [60, 34], luz: ['#f2cac5', '#ebdecb', '#edccca'] },
  'estacao-11': { foco: [42, 74], luz: ['#ecd4ca', '#f2dfc4', '#efdfc8'] },
  'estacao-12': { foco: [32, 34], luz: ['#f3e0c3', '#ebe0cb', '#c1dff6'] },
  'estacao-13': { foco: [58, 62], luz: ['#f1ddc6', '#ebdfcb', '#ebdfcb'] },
  'estacao-14': { foco: [52, 48], luz: ['#f6e4c1', '#f6cdc1', '#f6d0c1'] },
}
