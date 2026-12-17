/**
  File: configureAmplify.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Configure shared Alberta Tomorrow Cognito pools and the REST API.

  Usage:
  - Imported by the auth provider before Cognito auth methods are used.

  Notes:
  - Local development uses abc-ui's development pool; production uses its Alberta pool.
  - Guest identity access supports the read-only teacher directory lookup.
 */

// Amplify
import { Amplify } from 'aws-amplify'

// Application code
import { albertaTomorrowBackend } from './backendConfig'

const cognitoConfig = import.meta.env.PROD
  ? {
      userPoolId: 'us-west-2_KgTWWVfTI',
      userPoolClientId: '1oiv1ls64g4cr25mldlp5806mk',
      identityPoolId: 'us-west-2:1c4a7a6b-db7f-4929-b41e-39c6e76033fe',
    }
  : {
      userPoolId: 'us-west-2_JwvMxqK8I',
      userPoolClientId: '6lge84qjhukbuqkv988h2pkk14',
      identityPoolId: 'us-west-2:3299ef20-be63-4b88-948e-66f6f7ab1e5f',
    }

Amplify.configure({
  API: {
    REST: {
      api: {
        endpoint: albertaTomorrowBackend.apiEndpoint,
        region: 'us-west-2',
      },
    },
  },
  Auth: {
    Cognito: {
      ...cognitoConfig,
      allowGuestAccess: true,
      loginWith: {
        email: true,
        username: true,
      },
    },
  },
})
