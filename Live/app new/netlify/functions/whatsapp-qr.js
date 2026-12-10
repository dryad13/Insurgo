import { handleWhatsapp } from '../../api/lib/whatsappProxy.js';
import { withCors } from '../../api/lib/security.js';

export default async (request) =>
  withCors(request, await handleWhatsapp(request, { path: '/qr', method: 'GET' }));

export const config = {
  path: '/api/whatsapp-qr',
};
