import { Card, Badge, Button, Input } from '@job-portal/shared-ui';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'JOBSEEKER' | 'EMPLOYER' | 'ADMIN';
  status: 'ACTIVE' | 'SUSPENDED' | 'PENDING';
  joinedAt: string;
}

const mockUsers: User[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'JOBSEEKER',
    status: 'ACTIVE',
    joinedAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Tech Corp',
    email: 'hr@techcorp.com',
    role: 'EMPLOYER',
    status: 'ACTIVE',
    joinedAt: '2024-01-10',
  },
  {
    id: '3',
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'JOBSEEKER',
    status: 'PENDING',
    joinedAt: '2024-01-20',
  },
];

const roleColors: Record<User['role'], 'primary' | 'warning' | 'success'> = {
  JOBSEEKER: 'primary',
  EMPLOYER: 'warning',
  ADMIN: 'success',
};

const statusColors: Record<User['status'], 'success' | 'warning' | 'danger'> = {
  ACTIVE: 'success',
  SUSPENDED: 'danger',
  PENDING: 'warning',
};

export default function UsersManagementPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">User Management</h1>
          <p className="mt-2 text-gray-600">Manage platform users and permissions</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">Export Data</Button>
          <Button>Add User</Button>
        </div>
      </div>

      <Card>
        <div className="space-y-4">
          <div className="flex space-x-4">
            <Input placeholder="Search users..." className="flex-1" />
            <select className="rounded-md border border-gray-300 px-3 py-2">
              <option>All Roles</option>
              <option>Jobseekers</option>
              <option>Employers</option>
              <option>Admins</option>
            </select>
            <select className="rounded-md border border-gray-300 px-3 py-2">
              <option>All Status</option>
              <option>Active</option>
              <option>Pending</option>
              <option>Suspended</option>
            </select>
          </div>
        </div>
      </Card>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-gray-200 bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">User</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Role</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">
                  Joined
                </th>
                <th className="px-4 py-3 text-right text-sm font-medium text-gray-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-4 py-4">
                    <div>
                      <p className="font-medium text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-600">{user.email}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <Badge variant={roleColors[user.role]}>{user.role}</Badge>
                  </td>
                  <td className="px-4 py-4">
                    <Badge variant={statusColors[user.status]}>{user.status}</Badge>
                  </td>
                  <td className="px-4 py-4 text-sm text-gray-600">{user.joinedAt}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                      <Button size="sm" variant="outline">
                        Edit
                      </Button>
                      {user.status === 'ACTIVE' ? (
                        <Button size="sm" variant="danger">
                          Suspend
                        </Button>
                      ) : (
                        <Button size="sm" variant="success">
                          Activate
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
