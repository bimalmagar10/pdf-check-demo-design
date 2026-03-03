import { z } from 'zod';

export const rolesNames = ['admin', 'user'] as const;
export type Role = (typeof rolesNames)[number];
export const zRole: () => z.ZodType<Role> = () => z.enum(rolesNames);

export type Permission = {
  apps?: Array<'app' | 'manager'>;
};
