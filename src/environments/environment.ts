/**
 * Production environment. Set serviceUrl at deploy time to prefix external service paths.
 * When empty, external targets use in-app routes under /go/:linkKey.
 */
export const environment = {
  production: true,
  serviceUrl: '',
};
