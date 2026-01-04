import { Card, Badge, Button } from '@job-portal/shared-ui';

interface Applicant {
  id: string;
  name: string;
  email: string;
  experience: string;
  skills: string[];
  status: 'NEW' | 'REVIEWING' | 'SHORTLISTED' | 'REJECTED';
  appliedAt: string;
}

const mockApplicants: Applicant[] = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@example.com',
    experience: '5 years',
    skills: ['React', 'TypeScript', 'Node.js'],
    status: 'NEW',
    appliedAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane.smith@example.com',
    experience: '3 years',
    skills: ['React', 'Redux', 'JavaScript'],
    status: 'REVIEWING',
    appliedAt: '2024-01-14',
  },
];

const statusColors: Record<Applicant['status'], 'primary' | 'warning' | 'success' | 'danger'> = {
  NEW: 'primary',
  REVIEWING: 'warning',
  SHORTLISTED: 'success',
  REJECTED: 'danger',
};

export default function ApplicantsListPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Applicants</h1>
          <p className="mt-2 text-gray-600">Review and manage job applications</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">Filter</Button>
          <Button variant="outline">Export</Button>
        </div>
      </div>

      <div className="grid gap-4">
        {mockApplicants.map((applicant) => (
          <Card key={applicant.id} hoverable>
            <div className="flex items-start justify-between">
              <div className="flex-1 space-y-2">
                <div className="flex items-center space-x-3">
                  <h3 className="text-lg font-semibold text-gray-900">{applicant.name}</h3>
                  <Badge variant={statusColors[applicant.status]}>{applicant.status}</Badge>
                </div>
                <p className="text-sm text-gray-600">{applicant.email}</p>
                <p className="text-sm text-gray-700">Experience: {applicant.experience}</p>
                <div className="flex flex-wrap gap-2">
                  {applicant.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" size="sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
                <p className="text-xs text-gray-500">Applied on {applicant.appliedAt}</p>
              </div>
              <div className="flex flex-col space-y-2">
                <Button size="sm">View Profile</Button>
                <Button size="sm" variant="outline">
                  Download Resume
                </Button>
                <div className="flex space-x-2">
                  <Button size="sm" variant="success">
                    Shortlist
                  </Button>
                  <Button size="sm" variant="danger">
                    Reject
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
