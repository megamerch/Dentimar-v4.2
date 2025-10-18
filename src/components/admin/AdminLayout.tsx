import { ReactNode } from 'react';
import { useAdmin } from '../../contexts/AdminContext';
import {
  LayoutDashboard,
  Calendar,
  Users,
  FileText,
  Stethoscope,
  Settings,
  FileCheck,
  Receipt,
  LogOut
} from 'lucide-react';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const { signOut } = useAdmin();

  const navigate = (path: string) => {
    window.location.href = path;
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: Calendar, label: 'Calendar', path: '/admin/calendar' },
    { icon: Calendar, label: 'Appointments', path: '/admin/appointments' },
    { icon: Users, label: 'Contacts', path: '/admin/contacts' },
    { icon: FileText, label: 'Files', path: '/admin/files' },
    { icon: Stethoscope, label: 'Treatments', path: '/admin/treatments' },
    { icon: Settings, label: 'Calendar Settings', path: '/admin/calendar-settings' },
    { icon: FileCheck, label: 'Quotes', path: '/admin/quotes' },
    { icon: Receipt, label: 'Invoices', path: '/admin/invoices' },
  ];

  const handleLogout = async () => {
    await signOut();
    window.location.href = '/admin/login';
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        <aside className="w-64 bg-navy-700 text-white min-h-screen">
          <div className="p-6">
            <h1 className="text-2xl font-bold">Dentimar Admin</h1>
          </div>
          <nav className="mt-6">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  onClick={() => navigate(item.path)}
                  className="w-full flex items-center gap-3 px-6 py-3 hover:bg-navy-600 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-6 py-3 hover:bg-red-600 transition-colors mt-4"
            >
              <LogOut className="w-5 h-5" />
              Logout
            </button>
          </nav>
        </aside>
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
