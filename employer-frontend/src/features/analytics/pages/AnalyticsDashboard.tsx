import { Card, CardHeader, CardTitle, CardContent } from '@job-portal/shared-ui';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const applicationData = [
  { month: 'Jan', applications: 45, views: 320 },
  { month: 'Feb', applications: 52, views: 380 },
  { month: 'Mar', applications: 68, views: 450 },
  { month: 'Apr', applications: 71, views: 520 },
  { month: 'May', applications: 85, views: 610 },
  { month: 'Jun', applications: 92, views: 680 },
];

const jobPerformance = [
  { job: 'Senior Developer', applications: 45, views: 320 },
  { job: 'UX Designer', applications: 38, views: 280 },
  { job: 'Product Manager', applications: 52, views: 410 },
  { job: 'Data Scientist', applications: 41, views: 350 },
];

export default function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics Dashboard</h1>
        <p className="mt-2 text-gray-600">Track your hiring performance</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Total Jobs</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">24</p>
              <p className="mt-1 text-xs text-green-600">+12% from last month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Total Applications</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">413</p>
              <p className="mt-1 text-xs text-green-600">+28% from last month</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Shortlisted</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">87</p>
              <p className="mt-1 text-xs text-gray-600">21% acceptance rate</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <p className="text-sm font-medium text-gray-600">Hired</p>
              <p className="mt-2 text-3xl font-bold text-gray-900">12</p>
              <p className="mt-1 text-xs text-green-600">2.9% conversion</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Applications Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={applicationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="applications" stroke="#2563eb" strokeWidth={2} />
                <Line type="monotone" dataKey="views" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Job Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={jobPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="job" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="applications" fill="#2563eb" />
                <Bar dataKey="views" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
