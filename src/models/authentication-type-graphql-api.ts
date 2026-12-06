import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The authentication type. */
export const AuthenticationTypeGraphqlApi = {
  ApiKey: "API_KEY",
  AwsIam: "AWS_IAM",
  AmazonCognitoUserPools: "AMAZON_COGNITO_USER_POOLS",
  OpenidConnect: "OPENID_CONNECT",
  AwsLambda: "AWS_LAMBDA",
} as const;
export type AuthenticationTypeGraphqlApi =
  | (typeof AuthenticationTypeGraphqlApi)[keyof typeof AuthenticationTypeGraphqlApi]
  | (string & {});

export const authenticationTypeGraphqlApiSchema: EnumSchema<AuthenticationTypeGraphqlApi> =
  s.enumOf<AuthenticationTypeGraphqlApi>(AuthenticationTypeGraphqlApi);
