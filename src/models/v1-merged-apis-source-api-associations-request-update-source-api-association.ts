import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  sourceApiAssociationConfigSchema,
  type SourceApiAssociationConfig,
} from "./source-api-association-config.js";

export type V1MergedApisSourceApiAssociationsRequestUpdateSourceApiAssociation = {
  /** The description field. */
  description?: string;
  sourceApiAssociationConfig?: SourceApiAssociationConfig;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1MergedApisSourceApiAssociationsRequestUpdateSourceApiAssociationSchema: Schema<V1MergedApisSourceApiAssociationsRequestUpdateSourceApiAssociation> =
  s.object<V1MergedApisSourceApiAssociationsRequestUpdateSourceApiAssociation>(
    {
      description: s.optional(s.string()),
      sourceApiAssociationConfig: s.optional(s.lazy(() => sourceApiAssociationConfigSchema)),
    },
    { additionalProperties: s.json() },
  );
