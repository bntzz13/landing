import { FolderCheck, ReceiptText, ScanSearch, CalendarClock, Workflow, Cog, type LucideIcon } from "lucide-react";

/** One icon per service id (shared by the home strip and the solutions page). */
export const serviceIcons: Record<string, LucideIcon> = {
  documental: FolderCheck,
  facturacion: ReceiptText,
  incidencias: ScanSearch,
  seguimiento: CalendarClock,
  procesos: Workflow,
  automatizacion: Cog,
};
