import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AdminApp from '@/pages/admin/AdminApp';
import { CatalogProvider } from '@/lib/catalog';
import { AuthProvider } from '@/lib/auth';
import './index.css';

// Separate admin page: open  your-site/admin.html
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <CatalogProvider>
        <AdminApp />
      </CatalogProvider>
    </AuthProvider>
  </StrictMode>
);
