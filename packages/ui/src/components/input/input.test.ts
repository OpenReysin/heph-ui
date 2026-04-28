import { expect, test, describe } from 'vitest';

describe('heph-input', () => {
  test('input component can be imported', async () => {
    const { HephInput } = await import('../input/input.js');
    expect(HephInput).toBeDefined();
  });
});