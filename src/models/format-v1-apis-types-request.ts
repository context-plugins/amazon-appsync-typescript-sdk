import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The new type format: SDL or JSON. */
export const FormatV1ApisTypesRequest = {
  Sdl: "SDL",
  Json: "JSON",
} as const;
export type FormatV1ApisTypesRequest =
  | (typeof FormatV1ApisTypesRequest)[keyof typeof FormatV1ApisTypesRequest]
  | (string & {});

export const formatV1ApisTypesRequestSchema: EnumSchema<FormatV1ApisTypesRequest> =
  s.enumOf<FormatV1ApisTypesRequest>(FormatV1ApisTypesRequest);
