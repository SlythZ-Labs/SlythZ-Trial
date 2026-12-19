export interface Job {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements?: string;
  benefits?: string;
}

/**
 * Open roles shown on the Careers page. Add an object here to list a role,
 * leave the array empty to show "No Openings Right Now".
 */
export const JOBS: Job[] = [];
