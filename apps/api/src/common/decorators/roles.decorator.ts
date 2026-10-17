import { SetMetadata } from '@nestjs/common';
import type { UserRole } from '@monoprix/shared';

const Roles = (...roles: UserRole[]) => SetMetadata('roles', roles);

export { Roles };
