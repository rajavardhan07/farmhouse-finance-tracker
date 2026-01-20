import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { APP_ROUTES } from './routes/app.routes';

export const appConfig = {
  providers: [provideHttpClient(), provideRouter(APP_ROUTES)],
};
