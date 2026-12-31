import { describeFxRate } from './progressText';

describe('describeFxRate', () => {
  it('gives the rate and its day', () => {
    expect(describeFxRate({ from: 'USD', to: 'THB', rate: 35.2, date: '2026-11-04' })).toBe('1 USD = 35.20 THB, 4 Nov 2026');
  });

  it('keeps small rates readable and drops an unknown date', () => {
    expect(describeFxRate({ from: 'THB', to: 'USD', rate: 0.028409, date: '' })).toBe('1 THB = 0.0284 USD');
  });
});
