import type { InkId, InkTheme } from '../types';

export const INK_ORDER: InkId[] = ['black', 'blue', 'red', 'green', 'purple'];

export const INK_THEMES: Record<InkId, InkTheme> = {
  black: {
    id: 'black',
    label: 'Black',
    labelZh: '黑墨',
    ink: '#000000',
    desk: '#ffd22e',
    tint: '#ffd65c',
    secondary: '#292929',
  },
  blue: {
    id: 'blue',
    label: 'Blue',
    labelZh: '藍墨',
    ink: '#1c3aa9',
    desk: '#a9d3ff',
    tint: '#ffd97a',
    secondary: '#405ab7',
  },
  red: {
    id: 'red',
    label: 'Red',
    labelZh: '紅墨',
    ink: '#a81c14',
    desk: '#ffc6cd',
    tint: '#ffcf9e',
    secondary: '#b6403a',
  },
  green: {
    id: 'green',
    label: 'Green',
    labelZh: '綠墨',
    ink: '#0d5a36',
    desk: '#b4e39a',
    tint: '#f3e07a',
    secondary: '#347456',
  },
  purple: {
    id: 'purple',
    label: 'Purple',
    labelZh: '紫墨',
    ink: '#5a2391',
    desk: '#dac6ff',
    tint: '#ffc9dc',
    secondary: '#7446a3',
  },
};
