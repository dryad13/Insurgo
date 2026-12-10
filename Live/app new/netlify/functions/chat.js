import { handleChat } from '../../api/lib/chatHandler.js';
import { withCors } from '../../api/lib/security.js';

export default async (request) => withCors(request, await handleChat(request));

export const config = {
  path: '/api/chat',
};
