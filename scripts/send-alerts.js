/**
 * CLI MANUAL / CRON PARA DESPACHO DE ALERTAS (R4)
 * Uso: node --env-file=.env scripts/send-alerts.js [--dry-run]
 */
import { dispatchAlerts } from '../src/data/alertsDispatcher.js';

const dryRun = process.argv.includes('--dry-run');

try {
  const result = await dispatchAlerts({ dryRun });
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.status === 'DELIVERY_FAILED' ? 1 : 0);
} catch (err) {
  console.error('Error ejecutando send-alerts:', err.message);
  process.exit(1);
}
