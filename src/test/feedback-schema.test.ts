import { describe, expect, it } from 'vitest';
import { feedbackSchema } from '@/lib/feedback-schema';

describe('feedback validation', () => {
  const valid = { name: 'A visitor', email: 'visitor@example.com', message: 'My feedback' };
  it('accepts a complete feedback message', () => {
    expect(feedbackSchema.parse(valid).message).toBe('My feedback');
  });
  it('rejects an empty name', () => {
    expect(feedbackSchema.safeParse({ ...valid, name: ' ' }).success).toBe(false);
  });
  it('rejects an invalid email', () => {
    expect(feedbackSchema.safeParse({ ...valid, email: 'not-an-email' }).success).toBe(false);
  });
  it('rejects an empty message', () => {
    expect(feedbackSchema.safeParse({ ...valid, message: ' ' }).success).toBe(false);
  });
});
