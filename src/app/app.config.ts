import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideToastr } from '@iqx-limited/ngx-toastr';
import { provideAnimations } from '@angular/platform-browser/animations';
import { authInterceptor } from './interceptors/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes), provideClientHydration(),
    provideHttpClient(
       withInterceptors([authInterceptor])
    ),  provideAnimations(),
    provideToastr({
  timeOut: 3000,
  positionClass: 'toast-top-center',
  preventDuplicates: true,
  closeButton: true,
  progressBar: true,
  tapToDismiss: true
})
  ]
};
