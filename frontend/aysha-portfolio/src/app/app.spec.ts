import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the portfolio introduction', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hi, I’m Aysha.');
    expect(compiled.querySelector('.button-outline')?.getAttribute('href')).toBe('/Aysha-Fathima-Resume.pdf');
    const sayHello = compiled.querySelector('.contact-actions .button-primary');
    expect(sayHello?.getAttribute('href')).toBe(
      'https://mail.google.com/mail/?view=cm&fs=1&to=fathimaayesha994@gmail.com',
    );
    expect(sayHello?.getAttribute('target')).toBe('_blank');
  });

  it('should filter projects by category', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const fullStackFilter = Array.from(compiled.querySelectorAll('.filter-button'))
      .find((button) => button.textContent?.includes('Full-stack')) as HTMLButtonElement;

    fullStackFilter.click();
    fixture.detectChanges();

    expect(compiled.querySelectorAll('.project-card').length).toBe(2);
    expect(compiled.querySelector('.project-card')?.textContent).toContain('Enterprise tax platform');
  });

  it('should show and dismiss project details', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    (compiled.querySelector('.project-card') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(compiled.querySelector('[role="dialog"]')).toBeTruthy();

    (compiled.querySelector('.modal-close') as HTMLButtonElement).click();
    fixture.detectChanges();
    expect(compiled.querySelector('[role="dialog"]')).toBeNull();
  });
});
