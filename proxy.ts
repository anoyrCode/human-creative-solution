import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

export default createMiddleware(routing);

export const config = {
  matcher: [
    // Match all paths except api routes, _next, static files, favicon
    '/((?!api|_next|_vercel|favicon\\.ico|logo\\.png|robots\\.txt|sitemap\\.xml|opengraph-image|twitter-image).*)',
  ],
};
