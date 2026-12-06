import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ApiTypeListGraphqlApis = {
  Graphql: "GRAPHQL",
  Merged: "MERGED",
} as const;
export type ApiTypeListGraphqlApis =
  | (typeof ApiTypeListGraphqlApis)[keyof typeof ApiTypeListGraphqlApis]
  | (string & {});

export const apiTypeListGraphqlApisSchema: EnumSchema<ApiTypeListGraphqlApis> =
  s.enumOf<ApiTypeListGraphqlApis>(ApiTypeListGraphqlApis);
