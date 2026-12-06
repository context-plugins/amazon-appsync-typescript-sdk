import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of the DataSource. */
export const TypeV1ApisDatasourcesRequest = {
  AwsLambda: "AWS_LAMBDA",
  AmazonDynamodb: "AMAZON_DYNAMODB",
  AmazonElasticsearch: "AMAZON_ELASTICSEARCH",
  None: "NONE",
  Http: "HTTP",
  RelationalDatabase: "RELATIONAL_DATABASE",
  AmazonOpensearchService: "AMAZON_OPENSEARCH_SERVICE",
  AmazonEventbridge: "AMAZON_EVENTBRIDGE",
  AmazonBedrockRuntime: "AMAZON_BEDROCK_RUNTIME",
} as const;
export type TypeV1ApisDatasourcesRequest =
  | (typeof TypeV1ApisDatasourcesRequest)[keyof typeof TypeV1ApisDatasourcesRequest]
  | (string & {});

export const typeV1ApisDatasourcesRequestSchema: EnumSchema<TypeV1ApisDatasourcesRequest> =
  s.enumOf<TypeV1ApisDatasourcesRequest>(TypeV1ApisDatasourcesRequest);
