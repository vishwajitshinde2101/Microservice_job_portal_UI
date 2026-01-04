import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input, Card, Badge } from '@job-portal/shared-ui';
import { MainLayout } from '@/shared/components/layouts/MainLayout';

const trendingSkills = [
  'React', 'Node.js', 'Python', 'Java', 'AWS', 'Docker',
  'TypeScript', 'MongoDB', 'PostgreSQL', 'Kubernetes'
];

const topCompanies = [
  { name: 'Google', jobs: 45, logo: '🔵' },
  { name: 'Microsoft', jobs: 38, logo: '🟦' },
  { name: 'Amazon', jobs: 52, logo: '🟧' },
  { name: 'Meta', jobs: 29, logo: '🔷' },
  { name: 'Apple', jobs: 31, logo: '⚫' },
  { name: 'Netflix', jobs: 18, logo: '🔴' },
];

const featuredJobs = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: 'Tech Innovators Inc.',
    location: 'Bangalore',
    experience: '3-5 years',
    salary: '₹15-25 LPA',
    skills: ['React', 'TypeScript', 'Redux'],
    postedDate: '2 days ago',
    applicants: 45,
  },
  {
    id: '2',
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    location: 'Mumbai',
    experience: '2-4 years',
    salary: '₹12-20 LPA',
    skills: ['Node.js', 'React', 'MongoDB'],
    postedDate: '1 day ago',
    applicants: 32,
  },
  {
    id: '3',
    title: 'DevOps Engineer',
    company: 'Cloud Solutions Ltd.',
    location: 'Hyderabad',
    experience: '4-6 years',
    salary: '₹18-30 LPA',
    skills: ['AWS', 'Docker', 'Kubernetes'],
    postedDate: '3 days ago',
    applicants: 28,
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchLocation, setSearchLocation] = useState('');

  const handleSearch = () => {
    navigate(`/jobs/search?keyword=${searchKeyword}&location=${searchLocation}`);
  };

  return (
    <MainLayout>
      <div className="space-y-12">
        {/* Hero Section */}
        <div className="rounded-2xl bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-16 text-white">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="text-4xl font-bold md:text-5xl">
              Find Your Dream Job Today
            </h1>
            <p className="mt-4 text-xl text-blue-100">
              Thousands of jobs in the computer, engineering and technology sectors are waiting for you.
            </p>

            {/* Search Bar */}
            <div className="mt-8 rounded-lg bg-white p-2 shadow-xl">
              <div className="flex flex-col gap-2 md:flex-row">
                <div className="flex-1">
                  <Input
                    placeholder="🔍 Skills, Designations, Companies"
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    className="border-0 bg-transparent text-gray-900 placeholder-gray-500"
                  />
                </div>
                <div className="flex-1">
                  <Input
                    placeholder="📍 Location"
                    value={searchLocation}
                    onChange={(e) => setSearchLocation(e.target.value)}
                    className="border-0 bg-transparent text-gray-900 placeholder-gray-500"
                  />
                </div>
                <Button onClick={handleSearch} size="lg" className="md:w-auto">
                  Search Jobs
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Card className="text-center">
            <div className="text-3xl font-bold text-blue-600">1000+</div>
            <div className="mt-1 text-sm text-gray-600">Live Jobs</div>
          </Card>
          <Card className="text-center">
            <div className="text-3xl font-bold text-blue-600">500+</div>
            <div className="mt-1 text-sm text-gray-600">Companies</div>
          </Card>
          <Card className="text-center">
            <div className="text-3xl font-bold text-blue-600">10k+</div>
            <div className="mt-1 text-sm text-gray-600">Job Seekers</div>
          </Card>
          <Card className="text-center">
            <div className="text-3xl font-bold text-blue-600">95%</div>
            <div className="mt-1 text-sm text-gray-600">Success Rate</div>
          </Card>
        </div>

        {/* Featured Jobs */}
        <div>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Featured Jobs</h2>
            <Button variant="outline" onClick={() => navigate('/jobs/search')}>
              View All Jobs →
            </Button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredJobs.map((job) => (
              <Card key={job.id} hoverable className="cursor-pointer">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{job.title}</h3>
                      <p className="mt-1 text-sm text-gray-600">{job.company}</p>
                    </div>
                    <Badge variant="primary" size="sm">
                      New
                    </Badge>
                  </div>

                  <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                    <span className="flex items-center">
                      📍 {job.location}
                    </span>
                    <span className="flex items-center">
                      💼 {job.experience}
                    </span>
                  </div>

                  <div className="text-lg font-semibold text-green-600">
                    {job.salary}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" size="sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t pt-3 text-xs text-gray-500">
                    <span>{job.postedDate}</span>
                    <span>{job.applicants} applicants</span>
                  </div>

                  <Button fullWidth variant="primary">
                    Apply Now
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Trending Skills */}
        <div>
          <h2 className="mb-4 text-2xl font-bold text-gray-900">Trending Skills</h2>
          <div className="flex flex-wrap gap-3">
            {trendingSkills.map((skill) => (
              <button
                key={skill}
                onClick={() => navigate(`/jobs/search?keyword=${skill}`)}
                className="rounded-full border-2 border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:border-blue-600 hover:bg-blue-600 hover:text-white"
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        {/* Top Companies */}
        <div>
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Top Companies Hiring</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {topCompanies.map((company) => (
              <Card
                key={company.name}
                hoverable
                className="cursor-pointer text-center"
              >
                <div className="text-4xl">{company.logo}</div>
                <div className="mt-2 font-semibold text-gray-900">{company.name}</div>
                <div className="mt-1 text-sm text-gray-600">{company.jobs} jobs</div>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex flex-col items-center justify-between gap-6 p-6 md:flex-row">
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-900">
                Ready to take the next step?
              </h3>
              <p className="mt-2 text-gray-600">
                Create a profile and get discovered by top companies
              </p>
            </div>
            <div className="flex gap-3">
              <Button size="lg" onClick={() => navigate('/profile')}>
                Create Profile
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/jobs/search')}>
                Browse Jobs
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
