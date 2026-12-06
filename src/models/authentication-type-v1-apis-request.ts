import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The new authentication type for the GraphqlApi object. */
export const AuthenticationTypeV1ApisRequest = {
  ApiKey: "API_KEY",
  AwsIam: "AWS_IAM",
  AmazonCognitoUserPools: "AMAZON_COGNITO_USER_POOLS",
  OpenidConnect: "OPENID_CONNECT",
  AwsLambda: "AWS_LAMBDA",
} as const;
export type AuthenticationTypeV1ApisRequest =
  | (typeof AuthenticationTypeV1ApisRequest)[keyof typeof AuthenticationTypeV1ApisRequest]
  | (string & {});

export const authenticationTypeV1ApisRequestSchema: EnumSchema<AuthenticationTypeV1ApisRequest> =
  s.enumOf<AuthenticationTypeV1ApisRequest>(AuthenticationTypeV1ApisRequest);
