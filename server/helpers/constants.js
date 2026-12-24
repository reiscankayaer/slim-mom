const PASSWORD_SALT_ROUNDS = 10;
// A short access token limits the damage if it leaks. The refresh token gets a new one while the session lives.
const ACCESS_TOKEN_LIFETIME_SECONDS = 15 * 60;
const SESSION_LIFETIME_SECONDS = 7 * 24 * 60 * 60;

module.exports = {
  PASSWORD_SALT_ROUNDS,
  ACCESS_TOKEN_LIFETIME_SECONDS,
  SESSION_LIFETIME_SECONDS,
};
