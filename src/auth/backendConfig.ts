/**
  File: backendConfig.ts | Author: Chace Nielson
  Date Created: Dec 9, 2026
  Date Updated: Dec 9, 2026

  Description:
  - Select the Alberta Tomorrow API and image bucket for this build environment.

  Usage:
  - Imported by Amplify configuration and account-profile services.

  Notes:
  - Values match the corresponding abc-ui environment configuration.
 */
export const albertaTomorrowBackend = import.meta.env.PROD
  ? {
      apiEndpoint:
        'https://aew7ptvn79.execute-api.us-west-2.amazonaws.com/abtomorrow-production', // productuin
      imageBucket: 'abtomorrow-production-images',
    }
  : {
      apiEndpoint:
        'https://ri57e4qful.execute-api.us-west-2.amazonaws.com/abctomorrow-abctomorrowdev20191028',
      imageBucket: 'abctomorrow-abctomorrowdev20191028-images',
    }
