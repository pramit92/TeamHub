import { InitialsPipe } from './initials.pipe';
import { LabelPipe } from './label.pipe';
import { RelativeTimePipe } from './relative-time.pipe';
import { TruncatePipe } from './truncate.pipe';

describe('Shared Pipes', () => {
  describe('InitialsPipe', () => {
    const pipe = new InitialsPipe();

    it('extracts up to 2 uppercase initials', () => {
      expect(pipe.transform('Ananya Sharma')).toBe('AS');
      expect(pipe.transform('Liam James OConnor')).toBe('LJ');
      expect(pipe.transform('Liam James OConnor', 3)).toBe('LJO');
    });

    it('returns "?" for empty values', () => {
      expect(pipe.transform('')).toBe('?');
      expect(pipe.transform(null)).toBe('?');
    });
  });

  describe('LabelPipe', () => {
    const pipe = new LabelPipe();

    it('formats hyphenated and overridden labels', () => {
      expect(pipe.transform('todo')).toBe('To do');
      expect(pipe.transform('review')).toBe('In review');
      expect(pipe.transform('in-progress')).toBe('In progress');
      expect(pipe.transform('on-hold')).toBe('On hold');
      expect(pipe.transform(null)).toBe('');
    });
  });

  describe('TruncatePipe', () => {
    const pipe = new TruncatePipe();

    it('truncates text longer than limit', () => {
      expect(pipe.transform('Hello world', 5)).toBe('Hello…');
      expect(pipe.transform('Short', 10)).toBe('Short');
      expect(pipe.transform(undefined)).toBe('');
    });
  });

  describe('RelativeTimePipe', () => {
    const pipe = new RelativeTimePipe();
    const now = new Date('2026-12-11T12:00:00.000Z');

    it('formats past and recent timestamps relative to now', () => {
      expect(pipe.transform('2026-12-11T11:59:45.000Z', now)).toBe('just now');
      expect(pipe.transform('2026-12-09T12:00:00.000Z', now)).toBe('2 days ago');
      expect(pipe.transform(null, now)).toBe('');
    });
  });
});
