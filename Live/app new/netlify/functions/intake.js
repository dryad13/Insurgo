import { handleIntake } from '../../api/lib/intakeHandler.js';
import { withCors } from '../../api/lib/security.js';

export default async (request) => withCors(request, await handleIntake(request));

export const config = {
  path: '/api/intake',
};
