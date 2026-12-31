import { describe, it, expect } from 'vitest';
import { INK_THEMES, INK_ORDER } from './themes';

describe('INK_THEMES', () => {
  it('defines all 5 paired palettes with exact spec hex values', () => {
    expect(INK_ORDER).toEqual(['black', 'blue', 'red', 'green', 'purple']);
    expect(INK_THEMES.black).toMatchObject({ ink: '#000000', desk: '#ffd22e', tint: '#ffd65c', secondary: '#292929' });
    expect(INK_THEMES.blue).toMatchObject({ ink: '#1c3aa9', desk: '#a9d3ff', tint: '#ffd97a', secondary: '#405ab7' });
    expect(INK_THEMES.red).toMatchObject({ ink: '#a81c14', desk: '#ffc6cd', tint: '#ffcf9e', secondary: '#b6403a' });
    expect(INK_THEMES.green).toMatchObject({ ink: '#0d5a36', desk: '#b4e39a', tint: '#f3e07a', secondary: '#347456' });
    expect(INK_THEMES.purple).toMatchObject({ ink: '#5a2391', desk: '#dac6ff', tint: '#ffc9dc', secondary: '#7446a3' });
  });
});
