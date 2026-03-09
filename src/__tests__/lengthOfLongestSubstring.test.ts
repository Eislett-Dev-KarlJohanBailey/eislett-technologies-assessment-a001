import { lengthOfLongestSubstring } from '../utils/lengthOfLongestSubstring';

describe('lengthOfLongestSubstring', () => {
  it('returns 0 for empty string', () => {
    expect(lengthOfLongestSubstring('')).toBe(0);
  });

  it('returns string length when all characters are unique', () => {
    expect(lengthOfLongestSubstring('abc')).toBe(3);
    expect(lengthOfLongestSubstring('abcdef')).toBe(6);
  });

  it('returns 1 when all characters are the same', () => {
    expect(lengthOfLongestSubstring('bbbbb')).toBe(1);
    expect(lengthOfLongestSubstring('aaaa')).toBe(1);
  });

  it('finds longest substring without repeating characters', () => {
    expect(lengthOfLongestSubstring('abcabcbb')).toBe(3);
    expect(lengthOfLongestSubstring('pwwkew')).toBe(3);
  });

  it('handles substring at the start', () => {
    expect(lengthOfLongestSubstring('dvdf')).toBe(3);
  });

  it('handles substring at the end', () => {
    expect(lengthOfLongestSubstring('aab')).toBe(2);
    expect(lengthOfLongestSubstring('tmmzuxt')).toBe(5);
  });

  it('handles single character', () => {
    expect(lengthOfLongestSubstring('a')).toBe(1);
  });
});
