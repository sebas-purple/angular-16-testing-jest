import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(() => TestBed.configureTestingModule({
    declarations: [AppComponent]
  }));

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have as title 'angular-16-testing'`, () => {
    const fixture = TestBed.createComponent(AppComponent);

    // esto tambien se puede llamar component
    const app = fixture.componentInstance;
    expect(app.title).toEqual('angular-16-testing');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);

    // component es lo se esta testeando
    const component = fixture.componentInstance;
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;

    // aqui se esta buscando el h1
    const h1 = compiled.querySelector("h1");
    expect(h1?.textContent).toContain(component.title);
  });
});
