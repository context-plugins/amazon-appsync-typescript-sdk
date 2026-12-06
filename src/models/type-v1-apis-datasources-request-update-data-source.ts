import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The new data source type. */
export const TypeV1ApisDatasourcesRequestUpdateDataSource = {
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
export type TypeV1ApisDatasourcesRequestUpdateDataSource =
  | (typeof TypeV1ApisDatasourcesRequestUpdateDataSource)[keyof typeof TypeV1ApisDatasourcesRequestUpdateDataSource]
  | (string & {});

export const typeV1ApisDatasourcesRequestUpdateDataSourceSchema: EnumSchema<TypeV1ApisDatasourcesRequestUpdateDataSource> =
  s.enumOf<TypeV1ApisDatasourcesRequestUpdateDataSource>(TypeV1ApisDatasourcesRequestUpdateDataSource);
