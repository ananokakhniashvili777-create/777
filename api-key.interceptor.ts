import { HttpInterceptorFn } from '@angular/common/http';

const API_KEY = '2646567a-554e-4a6b-a900-b3a0ee6a2498';

export const apiKeyInterceptor: HttpInterceptorFn = (req, next) => {
  const clonedRequest = req.clone({
    setHeaders: {
      'X-API-KEY': API_KEY  
    }
  });

  return next(clonedRequest);
};