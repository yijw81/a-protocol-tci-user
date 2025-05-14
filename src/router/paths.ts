export const ROUTERS = {
  HOME: '/',
  SIGNIN: '/auth/signin',
  SIGNUP: '/auth/signup',
  WELCOME: '/auth/welcome',
  FINDID: '/auth/find-id',
  FINDPASSWORD: '/auth/find-password',
  RESETPASSWORD: '/reset-password/:token',
  PRIVACY: '/privacy',
  TERMS: '/terms',

  APPLY_TCI: '/apply-tci',
  APPLY_HISTORY: '/apply-history',
  APPLY_DETAIL: '/apply-history/:id',

  TCI_DETAIL: '/tcis/:clinicId/detail/:tciId',

  SELF_CHECK: '/self-check',

  AUTH_SUCCESS: '/auth/success',
  AUTH_FAILURE: '/auth/fail',
  INVITE_INSTITUTION: '/invites'
}
