import { useQuery } from '@tanstack/react-query';
import { adminAPI } from '../../services/api';

export default function AdminDashboard() {
  const { data: dashboardData } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: () => adminAPI.getDashboard()
  });

  const stats = dashboardData?.data || {
    totalUsers: 0,
    totalPayments: 0,
    totalRevenue: 0,
    activeSubscriptions: 0
  };

  const statCards = [
    { label: 'Total Users', value: stats.totalUsers, color: 'bg-blue-100' },
    { label: 'Total Payments', value: stats.totalPayments, color: 'bg-green-100' },
    { label: 'Total Revenue', value: `₹${stats.totalRevenue}`, color: 'bg-purple-100' },
    { label: 'Active Subscriptions', value: stats.activeSubscriptions, color: 'bg-yellow-100' }
  ];

  return (
    <div className="py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Manage your platform</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <div key={index} className={`${card.color} rounded-lg p-6`}>
            <p className="text-gray-600 text-sm font-medium">{card.label}</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Management Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Users Management */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">User Management</h2>
          <p className="text-gray-600 mb-4">Manage user accounts and permissions</p>
          <a
            href="/admin/users"
            className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            View Users
          </a>
        </div>

        {/* Payments Management */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Payment Management</h2>
          <p className="text-gray-600 mb-4">Track and manage payments</p>
          <a
            href="/admin/payments"
            className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
          >
            View Payments
          </a>
        </div>

        {/* Support Tickets */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Support Tickets</h2>
          <p className="text-gray-600 mb-4">Manage support tickets and customer issues</p>
          <a
            href="/admin/tickets"
            className="inline-block bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
          >
            View Tickets
          </a>
        </div>

        {/* Audit Logs */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Audit Logs</h2>
          <p className="text-gray-600 mb-4">Review system activity and changes</p>
          <a
            href="/admin/audit-logs"
            className="inline-block bg-yellow-600 text-white px-6 py-2 rounded-lg hover:bg-yellow-700"
          >
            View Logs
          </a>
        </div>
      </div>
    </div>
  );
}
