export enum AuthState {
  INITIALIZING = 'INITIALIZING', // When the app is open, it will check if the user is logged in or not
  LOGGING_IN = 'LOGGING_IN', // When the user is logging in
  LOGGING_OUT = 'LOGGING_OUT', // When the user is logging out
  LOGGED_OUT = 'LOGGED_OUT', // When the user is logged out
  AUTHENTICATED = 'AUTHENTICATED' // When the user is logged in
}
