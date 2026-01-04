import { useState } from 'react';
import { Card, Input, Button, Badge, Select, SelectOption } from '@job-portal/shared-ui';
import { MainLayout } from '@/shared/components/layouts/MainLayout';

const experienceOptions: SelectOption[] = [
  { value: '', label: 'Experience' },
  { value: '0-1', label: '0-1 years' },
  { value: '1-3', label: '1-3 years' },
  { value: '3-5', label: '3-5 years' },
  { value: '5-10', label: '5-10 years' },
  { value: '10+', label: '10+ years' },
];

const salaryOptions: SelectOption[] = [
  { value: '', label: 'Salary' },
  { value: '0-3', label: '0-3 LPA' },
  { value: '3-6', label: '3-6 LPA' },
  { value: '6-10', label: '6-10 LPA' },
  { value: '10-15', label: '10-15 LPA' },
  { value: '15-25', label: '15-25 LPA' },
  { value: '25+', label: '25+ LPA' },
];

const jobTypeOptions: SelectOption[] = [
  { value: '', label: 'Job Type' },
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'contract', label: 'Contract' },
  { value: 'internship', label: 'Internship' },
];

const mockJobs = [
  {
    id: '1',
    title: 'Senior React Developer',
    company: 'Tech Innovators Inc.',
    companyLogo: '🏢',
    location: 'Bangalore, Karnataka',
    experience: '3-5 years',
    salary: '₹15-25 LPA',
    skills: ['React', 'TypeScript', 'Redux', 'Node.js'],
    description: 'We are looking for an experienced React developer to join our dynamic team...',
    postedDate: '2 days ago',
    applicants: 45,
    jobType: 'Full Time',
    workMode: 'Hybrid',
    isRemote: false,
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Full Stack Engineer',
    company: 'StartupXYZ',
    companyLogo: '🚀',
    location: 'Mumbai, Maharashtra',
    experience: '2-4 years',
    salary: '₹12-20 LPA',
    skills: ['Node.js', 'React', 'MongoDB', 'AWS'],
    description: 'Join our fast-paced startup and work on cutting-edge technologies...',
    postedDate: '1 day ago',
    applicants: 32,
    jobType: 'Full Time',
    workMode: 'Remote',
    isRemote: true,
    isFeatured: false,
  },
  {
    id: '3',
    title: 'DevOps Engineer',
    company: 'Cloud Solutions Ltd.',
    companyLogo: '☁️',
    location: 'Hyderabad, Telangana',
    experience: '4-6 years',
    salary: '₹18-30 LPA',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins'],
    description: 'We need a skilled DevOps engineer to manage our cloud infrastructure...',
    postedDate: '3 days ago',
    applicants: 28,
    jobType: 'Full Time',
    workMode: 'Office',
    isRemote: false,
    isFeatured: true,
  },
  {
    id: '4',
    title: 'Frontend Developer',
    company: 'Digital Agency',
    companyLogo: '🎨',
    location: 'Pune, Maharashtra',
    experience: '1-3 years',
    salary: '₹8-15 LPA',
    skills: ['React', 'JavaScript', 'CSS', 'HTML'],
    description: 'Looking for a creative frontend developer with strong UI/UX sense...',
    postedDate: '1 week ago',
    applicants: 67,
    jobType: 'Full Time',
    workMode: 'Office',
    isRemote: false,
    isFeatured: false,
  },
  {
    id: '5',
    title: 'Backend Engineer',
    company: 'FinTech Solutions',
    companyLogo: '💰',
    location: 'Gurgaon, Haryana',
    experience: '3-6 years',
    salary: '₹16-28 LPA',
    skills: ['Java', 'Spring Boot', 'MySQL', 'Microservices'],
    description: 'Join our fintech team and build scalable banking solutions...',
    postedDate: '4 days ago',
    applicants: 51,
    jobType: 'Full Time',
    workMode: 'Hybrid',
    isRemote: false,
    isFeatured: true,
  },
];

export default function JobSearchPage() {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [selectedSalary, setSelectedSalary] = useState('');
  const [selectedJobType, setSelectedJobType] = useState('');
  const [showFilters, setShowFilters] = useState(true);

  return (
    <MainLayout>
      <div className="flex gap-6">
        {/* Filters Sidebar */}
        {showFilters && (
          <div className="w-72 flex-shrink-0">
            <Card className="sticky top-4">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">Filters</h3>
                  <button
                    onClick={() => {
                      setSelectedExperience('');
                      setSelectedSalary('');
                      setSelectedJobType('');
                    }}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    Clear All
                  </button>
                </div>

                {/* Work Mode Filter */}
                <div>
                  <h4 className="mb-3 text-sm font-medium text-gray-700">Work Mode</h4>
                  <div className="space-y-2">
                    {['Work from Office', 'Remote', 'Hybrid'].map((mode) => (
                      <label key={mode} className="flex items-center">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">{mode}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Experience Filter */}
                <div>
                  <h4 className="mb-3 text-sm font-medium text-gray-700">Experience</h4>
                  <Select
                    options={experienceOptions}
                    value={selectedExperience}
                    onChange={(e) => setSelectedExperience(e.target.value)}
                  />
                </div>

                {/* Salary Filter */}
                <div>
                  <h4 className="mb-3 text-sm font-medium text-gray-700">Salary</h4>
                  <Select
                    options={salaryOptions}
                    value={selectedSalary}
                    onChange={(e) => setSelectedSalary(e.target.value)}
                  />
                </div>

                {/* Job Type Filter */}
                <div>
                  <h4 className="mb-3 text-sm font-medium text-gray-700">Job Type</h4>
                  <Select
                    options={jobTypeOptions}
                    value={selectedJobType}
                    onChange={(e) => setSelectedJobType(e.target.value)}
                  />
                </div>

                {/* Location Filter */}
                <div>
                  <h4 className="mb-3 text-sm font-medium text-gray-700">Top Locations</h4>
                  <div className="space-y-2">
                    {['Bangalore', 'Mumbai', 'Delhi NCR', 'Hyderabad', 'Pune'].map((city) => (
                      <label key={city} className="flex items-center">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">{city}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Company Type */}
                <div>
                  <h4 className="mb-3 text-sm font-medium text-gray-700">Company Type</h4>
                  <div className="space-y-2">
                    {['MNC', 'Startup', 'Corporate', 'Foreign MNC'].map((type) => (
                      <label key={type} className="flex items-center">
                        <input
                          type="checkbox"
                          className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1">
          {/* Search Bar */}
          <Card className="mb-6">
            <div className="flex flex-col gap-3 md:flex-row">
              <Input
                placeholder="🔍 Search jobs by skills, designation, companies"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                className="flex-1"
              />
              <Input
                placeholder="📍 Location"
                value={searchLocation}
                onChange={(e) => setSearchLocation(e.target.value)}
                className="flex-1"
              />
              <Button className="md:w-auto">Search</Button>
            </div>
          </Card>

          {/* Results Header */}
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-gray-900">
                {mockJobs.length} Jobs Found
              </h2>
              <p className="text-sm text-gray-600">Based on your profile and search</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="text-sm text-blue-600 hover:text-blue-700 md:hidden"
              >
                {showFilters ? 'Hide' : 'Show'} Filters
              </button>
              <Select
                options={[
                  { value: 'relevance', label: 'Relevance' },
                  { value: 'date', label: 'Date' },
                  { value: 'salary', label: 'Salary' },
                ]}
                defaultValue="relevance"
                className="w-36"
              />
            </div>
          </div>

          {/* Job Listings */}
          <div className="space-y-4">
            {mockJobs.map((job) => (
              <Card key={job.id} hoverable className="relative cursor-pointer">
                {job.isFeatured && (
                  <div className="absolute right-4 top-4">
                    <Badge variant="warning">Featured</Badge>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-gray-100 text-2xl">
                      {job.companyLogo}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 hover:text-blue-600">
                        {job.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-gray-700">
                        {job.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span className="flex items-center">
                      💼 {job.experience}
                    </span>
                    <span className="flex items-center">
                      📍 {job.location}
                    </span>
                    <span className="flex items-center">
                      💰 {job.salary}
                    </span>
                    <span className="flex items-center">
                      {job.isRemote ? '🏠' : '🏢'} {job.workMode}
                    </span>
                  </div>

                  <p className="text-sm text-gray-600 line-clamp-2">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" size="sm">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t pt-4">
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span>🕒 {job.postedDate}</span>
                      <span>👥 {job.applicants} applicants</span>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Save
                      </Button>
                      <Button size="sm">
                        Apply
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex justify-center">
            <div className="flex gap-2">
              <Button variant="outline" disabled>
                Previous
              </Button>
              <Button variant="primary">1</Button>
              <Button variant="outline">2</Button>
              <Button variant="outline">3</Button>
              <Button variant="outline">Next</Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
