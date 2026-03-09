import { formatGreeting } from '../utils/formatGreeting';

describe('formatGreeting', () => {
  it('returns "Hello, <name>!" for a non-empty name', () => {
    expect(formatGreeting('Alice')).toBe('Hello, Alice!');
    expect(formatGreeting('Bob')).toBe('Hello, Bob!');
  });

  it('returns "Hello, World!" when name is empty string', () => {
    expect(formatGreeting('')).toBe('Hello, World!');
  });

  it('returns "Hello, World!" when name is only whitespace', () => {
    expect(formatGreeting('   ')).toBe('Hello, World!');
    expect(formatGreeting('\t')).toBe('Hello, World!');
  });

  it('trims leading and trailing whitespace from name before greeting', () => {
    expect(formatGreeting('  Alice  ')).toBe('Hello, Alice!');
    expect(formatGreeting('\n Bob \n')).toBe('Hello, Bob!');
  });
});
