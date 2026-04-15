import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    // The double asterisk is a "Catch-All". 
    // It tells the server to let your AppRoutingModule handle ALL URLs.
    path: '**', 
    renderMode: RenderMode.Server
  }
];