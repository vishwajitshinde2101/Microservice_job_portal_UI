import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, Input, Button } from '@job-portal/shared-ui';

const jobSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(50, 'Description must be at least 50 characters'),
  location: z.string().min(2, 'Location is required'),
  jobType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACT', 'INTERNSHIP']),
  experience: z.string(),
  salary: z.string(),
  skills: z.string(),
});

type JobFormData = z.infer<typeof jobSchema>;

export default function PostJobPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
  });

  const onSubmit = async (data: JobFormData) => {
    console.log('Posting job:', data);
    // API call here
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Post a New Job</h1>
        <p className="mt-2 text-gray-600">Fill in the details to create a job posting</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Job Title"
            placeholder="e.g., Senior React Developer"
            error={errors.title?.message}
            {...register('title')}
          />

          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Job Description
            </label>
            <textarea
              className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              rows={6}
              placeholder="Describe the role, responsibilities, and requirements..."
              {...register('description')}
            />
            {errors.description && (
              <p className="mt-1.5 text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Location"
              placeholder="San Francisco, CA"
              error={errors.location?.message}
              {...register('location')}
            />

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Job Type
              </label>
              <select
                className="block w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                {...register('jobType')}
              >
                <option value="FULL_TIME">Full Time</option>
                <option value="PART_TIME">Part Time</option>
                <option value="CONTRACT">Contract</option>
                <option value="INTERNSHIP">Internship</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Experience Required"
              placeholder="e.g., 3-5 years"
              error={errors.experience?.message}
              {...register('experience')}
            />

            <Input
              label="Salary Range"
              placeholder="e.g., $120k - $150k"
              error={errors.salary?.message}
              {...register('salary')}
            />
          </div>

          <Input
            label="Required Skills"
            placeholder="React, TypeScript, Node.js"
            helperText="Separate skills with commas"
            error={errors.skills?.message}
            {...register('skills')}
          />

          <div className="flex justify-end space-x-4">
            <Button variant="outline">Save as Draft</Button>
            <Button type="submit">Publish Job</Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
