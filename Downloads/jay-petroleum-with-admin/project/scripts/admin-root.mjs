// When ADMIN_SITE=true (set on the separate "jay-admin" Vercel project),
// the admin page becomes the home page of that site.
import { copyFileSync, existsSync } from 'node:fs';

if (process.env.ADMIN_SITE === 'true') {
  if (!existsSync('dist/admin.html')) throw new Error('dist/admin.html not found');
  copyFileSync('dist/admin.html', 'dist/index.html');
  console.log('ADMIN_SITE=true -> admin page is now the home page of this build');
}
