import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1DomainnamesRequestUpdateDomainName = {
  /** A description of the DomainName. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1DomainnamesRequestUpdateDomainNameSchema: Schema<V1DomainnamesRequestUpdateDomainName> =
  s.object<V1DomainnamesRequestUpdateDomainName>(
    {
      description: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
