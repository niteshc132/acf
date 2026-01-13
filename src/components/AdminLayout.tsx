import { AdminHeader } from "./AdminHeader";

export const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="px-4 pb-12">
      <AdminHeader />
      {children}
    </main>
  );
};
