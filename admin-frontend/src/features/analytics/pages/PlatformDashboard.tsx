import { Card, CardHeader, CardTitle, CardContent } from '@job-portal/shared-ui';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const userGrowthData = [
  { month: 'Jan', jobseekers: 1200, employers: 85 },
  { month: 'Feb', jobseekers: 1450, employers: 102 },
  { month: 'Mar', jobseekers: 1780, employers: 128 },
  { month: 'Apr', jobseekers: 2100, employers: 156 },
  { month: 'May', jobseekers: 2580, employers: 189 },
  { month: 'Jun', jobseekers: 3120, employers: 224 },
];

const revenueData = [
  { month: 'Jan', revenue: 24500 },
  { month: 'Feb', revenue: 28900 },
  { month: 'Mar', revenue: 35200 },
  { month: 'Apr', revenue: 41800 },
  { month: 'May', revenue: 49200 },
  { month: 'Jun', revenue: 58600 },
];

export default function PlatformDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Platform Dashboard</h1>
        <p className="mt-2 text-gray-600">Monitor platform-wide metrics and performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Total Users</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">3,344</p>
              <p className="mt-1 text-xs text-green-600">+24% this month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Active Jobs</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">542</p>
              <p className="mt-1 text-xs text-green-600">+18% this month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Total Applications</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">8,921</p>
              <p className="mt-1 text-xs text-green-600">+32% this month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Monthly Revenue</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">$58.6k</p>
              <p className="mt-1 text-xs text-green-600">+19% from last month</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="jobseekers" stroke="#2563eb" strokeWidth={2} />
                <Line type="monotone" dataKey="employers" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="revenue" stroke="#2563eb" fill="#93c5fd" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { action: 'New employer registered', user: 'Tech Corp', time: '2 minutes ago' },
              { action: 'Job posted', user: 'InnovateTech', time: '15 minutes ago' },
              { action: 'New jobseeker registered', user: 'Sarah Johnson', time: '1 hour ago' },
              {
                action: 'Application submitted',
                user: 'Michael Brown',
                time: '2 hours ago',
              },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between border-b pb-3">
                <div>
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.user}</p>
                </div>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
