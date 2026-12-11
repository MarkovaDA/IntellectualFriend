import type { HealthController } from '@/character/model/health.js';

/**
 * HTTP handlers for service health checks.
 */
export const healthController: HealthController = {
  /**
   * `GET /api/health`
   *
   * Returns a simple ok payload so clients and proxies can verify the server is up.
   */
  get(_req, res) {
    res.json({ status: 'ok' });
  },
};
