import type Anthropic from '@anthropic-ai/sdk';

// L'attesa di un batch dell'API (immagini, didascalie, «In profondità»), con una scadenza: un batch
// che non finisce non deve tenere ferma la notte fino al limite del job. Di solito ci mette pochi
// minuti; dopo BATCH_DEADLINE_MS chi chiama decide se annullarlo o lasciarlo da riprendere.
export const BATCH_POLL_MS = 30_000;
export const BATCH_DEADLINE_MS = 90 * 60_000;

// true se il batch è finito, false se è scaduto il tempo.
export async function waitForBatch(client: Anthropic, batch: Anthropic.Messages.MessageBatch, deadlineMs = BATCH_DEADLINE_MS): Promise<boolean> {
  const started = Date.now();
  let status = batch;
  while (status.processing_status !== 'ended') {
    if (Date.now() - started > deadlineMs) return false;
    await new Promise((r) => setTimeout(r, BATCH_POLL_MS));
    status = await client.messages.batches.retrieve(batch.id);
  }
  return true;
}

// Annulla un batch scaduto (le richieste non ancora fatte non si pagano), senza far fallire chi chiama.
export async function cancelBatch(client: Anthropic, id: string): Promise<void> {
  await client.messages.batches.cancel(id).catch((err: unknown) => console.error(`  annullamento del batch ${id} non riuscito: ${err instanceof Error ? err.message : String(err)}`));
}
