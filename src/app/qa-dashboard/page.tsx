// app/qa-dashboard/page.tsx

import Navbar from "@/components/layout/Navbar";
import QADashboard from "@/sections/dashboard/QADashboard";

export default function QADashboardPage() {
  return (
    <>
      <Navbar />
      <main>
        <QADashboard />
      </main>
    </>
  );
}