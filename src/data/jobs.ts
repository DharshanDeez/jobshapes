import type { Job, LocatedJob } from '../types/job'
import { isLocatedJob } from '../types/job'

/**
 * Sample dataset for the assessment.
 *
 * Source: career page links + Hyderabad pincodes.
 * Lat/lng are approximate area centers used only for demo markers.
 */
export const SAMPLE_JOBS: Job[] = [
  {
    id: 'ms-frontend-freelance',
    title: 'Front-End Developer (Freelance) – React/Next.js',
    company: 'Microsoft',
    city: 'Hyderabad',
    employmentType: 'Contract',
    applyUrl:
      'https://apply.careers.microsoft.com/careers/job?pid=1970393557027262&hl=en',
    location: {
      lat: 17.2543,
      lng: 78.3809,
      label: 'Shamshabad / Outer Hyderabad',
      pincode: '501218',
    },
  },
  {
    id: 'infosys-external-256836',
    title: 'Software Engineer',
    company: 'Infosys',
    city: 'Hyderabad',
    employmentType: 'Full-time',
    applyUrl:
      'https://career.infosys.com/jobdesc?jobReferenceCode=INFSYS-EXTERNAL-256836&rc=0&jobType=normal',
    location: {
      lat: 17.4948,
      lng: 78.3996,
      label: 'Kukatpally',
      pincode: '500050',
    },
  },
  {
    id: 'wipro-java-quarkus',
    title: 'Java Fullstack Quarkus',
    company: 'Wipro',
    city: 'Hyderabad',
    employmentType: 'Full-time',
    applyUrl:
      'https://careers.wipro.com/job/Java-Fullstack-Quarkus/211437-en_US',
    location: {
      lat: 17.4401,
      lng: 78.3489,
      label: 'Gachibowli',
      pincode: '500032',
    },
  },
  {
    id: 'epam-data-devops',
    title: 'Data DevOps Engineer with Azure Databricks (Senior/Lead)',
    company: 'EPAM',
    city: 'Hyderabad',
    employmentType: 'Full-time',
    applyUrl:
      'https://careers.epam.com/ua/vacancy/data-devops-engineer-with-azure-databricks-senior-lead-blt01515545adbc33bb_en',
    location: {
      lat: 17.385,
      lng: 78.4747,
      label: 'Abids / Central Hyderabad',
      pincode: '500021',
    },
  },
  /**
   * Real remote role from the web (no office pin).
   * Source: Smartsheet Greenhouse board — Remote Eligible / USA.
   * Exercises list-only + centered “Fully remote” map panel UX.
   */
  {
    id: 'smartsheet-swe-i-remote',
    title: 'Software Engineer I (Remote Eligible)',
    company: 'Smartsheet',
    city: 'Remote',
    employmentType: 'Full-time',
    applyUrl: 'https://job-boards.greenhouse.io/smartsheet/jobs/8347710',
    location: null,
  },
]

/** Alias kept for existing imports / readability. */
export const jobs = SAMPLE_JOBS

/** Jobs that can be drawn as map markers. */
export const jobsWithLocation: LocatedJob[] = SAMPLE_JOBS.filter(isLocatedJob)

/** First job that has a pin — used as the initial selection. */
export function getDefaultSelectedJobId(
  list: Job[] = SAMPLE_JOBS,
): string | null {
  return list.find(isLocatedJob)?.id ?? list[0]?.id ?? null
}

export function findJobById(
  jobId: string | null,
  list: Job[] = SAMPLE_JOBS,
): Job | null {
  if (!jobId) return null
  return list.find((job) => job.id === jobId) ?? null
}
