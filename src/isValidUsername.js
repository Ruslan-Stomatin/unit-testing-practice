/**
 * Checks the username format used by an account registration form.
 * Invalid values return false without implicit type conversion.
 * @param {unknown} username
 * @returns {boolean}
 */
export function isValidUsername(username) {
  if (typeof username !== 'string') {
    return false;
  }

  return username.length >= 3
    && username.length <= 20
    && /^[A-Za-z]/.test(username)
    && !/[^A-Za-z0-9_]/.test(username);
}
