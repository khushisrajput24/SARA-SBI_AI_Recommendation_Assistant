import Sidebar from "@/comp/layout/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-[#070d1d]">

      <Sidebar />

      <main className="flex-1 overflow-y-auto p-10">
        {children}
      </main>

    </div>
  );
}