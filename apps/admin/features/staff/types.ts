import type { UserRole } from '@monoprix/shared';

/**
 * Staff feature types — admin view.
 * Reuses UserRole from @monoprix/shared, filtered to staff-eligible roles only.
 */

export type StaffRole = Extract<UserRole, 'ADMIN' | 'MANAGER' | 'STAFF'>;

export interface StaffMember {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: StaffRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateStaffDto {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: StaffRole;
}

export interface UpdateStaffDto {
  firstName?: string;
  lastName?: string;
  email?: string;
  role?: StaffRole;
  isActive?: boolean;
}
