import { TestBed } from '@angular/core/testing';
import { EnvCheckComponent } from './env-check.component';

describe('EnvCheckComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EnvCheckComponent],
    }).compileComponents();
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(EnvCheckComponent);

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should have translation initialized', () => {
    const fixture = TestBed.createComponent(EnvCheckComponent);

    expect(fixture.componentInstance.t).toBeDefined();
  });
});