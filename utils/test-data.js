const credentials = {
  valid: { username: process.env.APP_USERNAME || 'standard_user', password: process.env.APP_PASSWORD || 'secret_sauce' },
  invalid: { username: 'invalid_user', password: 'invalid_password' },
  lockedOut: { username: 'locked_out_user', password: process.env.APP_PASSWORD || 'secret_sauce' }
};
module.exports = { credentials };
