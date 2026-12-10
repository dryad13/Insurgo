import { proxyBridge } from '../../api/lib/whatsappProxy.js';
import { json } from '../../api/lib/security.js';

export { proxyBridge };

export function jsonResponse(payload, status = 200) {
  return json(payload, status);
}
