import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const FormatVariantQvmdos = {
  Sdl: "SDL",
  Json: "JSON",
} as const;
export type FormatVariantQvmdos =
  | (typeof FormatVariantQvmdos)[keyof typeof FormatVariantQvmdos]
  | (string & {});

export const formatVariantQvmdosSchema: EnumSchema<FormatVariantQvmdos> =
  s.enumOf<FormatVariantQvmdos>(FormatVariantQvmdos);
