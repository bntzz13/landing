import type { OpsState } from "../domain/types";
import { createSeed, SCHEMA_VERSION } from "./seed";

/**
 * Data access boundary. The UI only talks to an OpsRepository.
 * Today: LocalDemoRepository (browser localStorage, fictitious data).
 * Production: replace with an API-backed implementation (authenticated,
 * server-validated, audited) without touching the screens. See docs/ARCHITECTURE.md.
 */
export interface OpsRepository {
  load(): OpsState;
  save(state: OpsState): void;
  reset(): OpsState;
}

const KEY = "antebic.operations.demo.v1";

export class LocalDemoRepository implements OpsRepository {
  load(): OpsState {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as OpsState;
        if (parsed?.schemaVersion === SCHEMA_VERSION && Array.isArray(parsed.invoices)) return parsed;
      }
    } catch {
      /* corrupted or unavailable storage → fall back to a fresh seed */
    }
    const seed = createSeed();
    this.save(seed);
    return seed;
  }
  save(state: OpsState) {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full or blocked (private mode): the demo keeps working in memory */
    }
  }
  reset(): OpsState {
    try {
      window.localStorage.removeItem(KEY);
    } catch {}
    const seed = createSeed();
    this.save(seed);
    return seed;
  }
}
