import type { Locale } from "../config";
import es, { type OpsDictionary } from "./es";
import en from "./en";

export const opsDictionaries: Record<Locale, OpsDictionary> = { es, en };
export type { OpsDictionary };
