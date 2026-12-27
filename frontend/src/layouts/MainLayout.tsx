import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar.tsx';
import { Sidebar } from '../components/layout/Sidebar.tsx';
import { Footer } from '../components/layout/Footer.tsx';

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <Navbar />
      <Sidebar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
