import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  formatV1ApisTypesRequestSchema,
  type FormatV1ApisTypesRequest,
} from "./format-v1-apis-types-request.js";

export type V1ApisTypesRequestUpdateType = {
  /** The new definition. */
  definition?: string;
  /** The new type format: SDL or JSON. */
  format: FormatV1ApisTypesRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1ApisTypesRequestUpdateTypeSchema: Schema<V1ApisTypesRequestUpdateType> =
  s.object<V1ApisTypesRequestUpdateType>(
    {
      definition: s.optional(s.string()),
      format: formatV1ApisTypesRequestSchema,
    },
    { additionalProperties: s.json() },
  );
