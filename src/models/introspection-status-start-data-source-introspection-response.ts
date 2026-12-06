import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the introspection during creation. By default, when a new instrospection has been
 * created, the status will be set to PROCESSING. Once the operation has been completed, the status
 * will change to SUCCESS or FAILED depending on how the data was parsed. A FAILED operation will
 * return an error and its details as an introspectionStatusDetail.
 */
export const IntrospectionStatusStartDataSourceIntrospectionResponse = {
  Processing: "PROCESSING",
  Failed: "FAILED",
  Success: "SUCCESS",
} as const;
export type IntrospectionStatusStartDataSourceIntrospectionResponse =
  | (typeof IntrospectionStatusStartDataSourceIntrospectionResponse)[keyof typeof IntrospectionStatusStartDataSourceIntrospectionResponse]
  | (string & {});

export const introspectionStatusStartDataSourceIntrospectionResponseSchema: EnumSchema<IntrospectionStatusStartDataSourceIntrospectionResponse> =
  s.enumOf<IntrospectionStatusStartDataSourceIntrospectionResponse>(
    IntrospectionStatusStartDataSourceIntrospectionResponse,
  );
