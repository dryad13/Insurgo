import { handleWhatsapp } from '../../api/lib/whatsappProxy.js';
import { withCors } from '../../api/lib/security.js';

export default async (request) =>
  withCors(request, await handleWhatsapp(request, { path: '/send', method: 'POST' }));

export const config = {
  path: '/api/whatsapp-send',
};
