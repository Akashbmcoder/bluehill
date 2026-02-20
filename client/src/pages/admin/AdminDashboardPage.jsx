import { useEffect, useState } from 'react';
import { adminApi } from '../../api/adminApi';

function StatCard({ label, value }) {
  return (
    <article className="rounded-2xl bg-white p-5 shadow-soft">
      <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
      <p className="mt-2 font-heading text-3xl font-bold text-primary">{value}</p>
    </article>
  );
}

function AdminDashboardPage() {
  const [overview, setOverview] = useState(null);

  useEffect(() => {
    adminApi
      .getDashboardOverview()
      .then((response) => setOverview(response.data.data))
      .catch(() => setOverview(null));
  }, []);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-heading text-3xl font-bold text-ink">Dashboard Overview</h1>
        <p className="mt-1 text-sm text-slate-600">Live metrics from website inquiries and CMS modules.</p>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total Student Inquiries" value={overview?.totals?.inquiries ?? 0} />
        <StatCard label="Total Blogs" value={overview?.totals?.blogs ?? 0} />
        <StatCard label="Total Programs" value={overview?.totals?.programs ?? 0} />
        <StatCard label="Total Events" value={overview?.totals?.events ?? 0} />
      </section>

      <section className="rounded-2xl bg-white p-5 shadow-soft">
        <h2 className="font-heading text-2xl font-bold text-ink">Recent Messages</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b text-slate-500">
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Email</th>
                <th className="px-3 py-2">Program</th>
                <th className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {(overview?.recentMessages || []).map((message) => (
                <tr key={message._id} className="border-b last:border-b-0">
                  <td className="px-3 py-2 font-medium text-ink">{message.name}</td>
                  <td className="px-3 py-2">{message.email}</td>
                  <td className="px-3 py-2">{message.program || '-'}</td>
                  <td className="px-3 py-2 capitalize">{message.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default AdminDashboardPage;
