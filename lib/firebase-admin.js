
import { getVercelOidcToken } from "@vercel/oidc";
import { ExternalAccountClient } from "google-auth-library";

import {
  initializeApp,
  getApp,
  getApps
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const projectId = process.env.GCP_PROJECT_ID;

function createCredential() {
  const authClient = ExternalAccountClient.fromJSON({
    type: "external_account",
    audience: `//iam.googleapis.com/projects/${process.env.GCP_PROJECT_NUMBER}/locations/global/workloadIdentityPools/${process.env.GCP_WORKLOAD_IDENTITY_POOL_ID}/providers/${process.env.GCP_WORKLOAD_IDENTITY_POOL_PROVIDER_ID}`,
    subject_token_type: "urn:ietf:params:oauth:token-type:jwt",
    token_url: "https://sts.googleapis.com/v1/token",
    service_account_impersonation_url: `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${process.env.GCP_SERVICE_ACCOUNT_EMAIL}:generateAccessToken`,
    subject_token_supplier: {
      getSubjectToken: () => getVercelOidcToken()
    }
  });

  return {
    async getAccessToken() {
      const { token } = await authClient.getAccessToken();

      return {
        access_token: token,
        expiration_time:
          authClient.credentials.expiry_date || Date.now() + 3600000
      };
    }
  };
}

const app =
  getApps().length > 0
    ? getApp()
    : initializeApp({
        credential: createCredential(),
        projectId
      });

export const adminAuth = getAuth(app);
export const adminDb = getFirestore(app);
