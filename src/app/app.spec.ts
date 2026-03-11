import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { MSAL_GUARD_CONFIG, MsalService, MsalBroadcastService } from '@azure/msal-angular';
import { of } from 'rxjs';
import { InteractionStatus } from '@azure/msal-browser';

describe('App', () => {
  beforeEach(async () => {
    const msalServiceMock = {
      instance: {
        getAllAccounts: () => []
      },
      loginRedirect: () => {},
      logoutRedirect: () => {},
      initialize: () => of(void 0)
    };

    const msalBroadcastServiceMock = {
      inProgress$: of(InteractionStatus.None)
    };

    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: MSAL_GUARD_CONFIG,
          useValue: {
            interactionType: 'REDIRECT',
            authRequest: null
          }
        },
        {
          provide: MsalService,
          useValue: msalServiceMock
        },
        {
          provide: MsalBroadcastService,
          useValue: msalBroadcastServiceMock
        }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('msal-app');
  });
});
