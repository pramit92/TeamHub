import { FormControl, FormGroup } from '@angular/forms';
import { firstValueFrom, Observable } from 'rxjs';
import { AppValidators } from './app-validators';

describe('AppValidators', () => {
  it('rejects whitespace-only strings', () => {
    expect(AppValidators.noWhitespace(new FormControl('   '))).toEqual({ whitespace: true });
    expect(AppValidators.noWhitespace(new FormControl('valid'))).toBeNull();
    expect(AppValidators.noWhitespace(new FormControl(''))).toBeNull();
  });

  it('validates date ranges', () => {
    const validator = AppValidators.dateRange('start', 'end');
    const invalid = new FormGroup({
      start: new FormControl('2027-02-10'),
      end: new FormControl('2027-02-01'),
    });
    const valid = new FormGroup({
      start: new FormControl('2027-02-01'),
      end: new FormControl('2027-02-10'),
    });
    expect(validator(invalid)).toEqual({ dateRange: true });
    expect(validator(valid)).toBeNull();
  });

  it('checks async uniqueness while honoring exclude value', async () => {
    const validator = AppValidators.unique(
      () => ['WEB', 'MOB'],
      () => 'WEB',
    );
    const taken = await firstValueFrom(
      validator(new FormControl('mob')) as Observable<Record<string, boolean> | null>,
    );
    const excluded = await firstValueFrom(
      validator(new FormControl('WEB')) as Observable<Record<string, boolean> | null>,
    );
    const available = await firstValueFrom(
      validator(new FormControl('NEW')) as Observable<Record<string, boolean> | null>,
    );

    expect(taken).toEqual({ notUnique: true });
    expect(excluded).toBeNull();
    expect(available).toBeNull();
  });
});
