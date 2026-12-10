import { TestBed } from '@angular/core/testing';
import { StatCard } from './stat-card';

describe('StatCard', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatCard],
    }).compileComponents();
  });

  it('renders label, value, and optional hint', async () => {
    const fixture = TestBed.createComponent(StatCard);
    fixture.componentRef.setInput('label', 'Open tasks');
    fixture.componentRef.setInput('value', 14);
    fixture.componentRef.setInput('hint', '3 overdue');
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('Open tasks');
    expect(text).toContain('14');
    expect(text).toContain('3 overdue');
  });
});
