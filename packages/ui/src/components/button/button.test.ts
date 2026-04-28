import { expect, test, describe } from 'vitest';

describe('heph-button', () => {
  test('button component can be imported', async () => {
    const { HephButton } = await import('../button/button.js');
    expect(HephButton).toBeDefined();
  });
});