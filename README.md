# Username Validation

Practice Task 1. Unit Testing. Part 1.

This JavaScript project implements username format validation and verifies its
behavior with Mocha and Chai unit tests.

**Selected option: A.** The function is a string validator similar to the
password-validation example discussed during practical classes.

## Business logic

`isValidUsername(username)` checks whether a proposed username meets the format
rules of an account registration form. Its result indicates whether the username
has an acceptable format. Checking username availability is outside the function's
scope.

### Input and output

- **Input:** one value, `username`, expected to be a primitive JavaScript string.
- **Output:** the boolean `true` for a valid username or `false` otherwise.
- Invalid types and missing arguments return `false` without throwing an error.

### Business rules

1. The length must be **3–20 characters, inclusive**.
2. The first character must be a Latin letter: `A–Z` or `a–z`.
3. Subsequent characters may contain Latin letters, digits `0–9`, or `_`.
4. Spaces, punctuation other than `_`, non-Latin letters, and control characters
   are rejected anywhere in the string.
5. Input is validated exactly as supplied: no trimming or type conversion.
6. Both uppercase and lowercase letters are allowed.

All permitted characters are ASCII. Other characters are rejected by the format
rule.

## Installation and execution

Requirements: **Node.js 22.12.0 or newer** and npm.

Dependency installation and execution of all tests from the project root:

```sh
npm ci
npm test
```

Dependency versions are recorded in `package-lock.json`. The project uses
JavaScript modules (`import` / `export`) and requires no build step.

Separate execution of the Smoke and Domain suites:

```sh
npm run test:smoke
npm run test:domain
```

## Test scenarios

| Category | Scenarios | Expected result |
| --- | --- | --- |
| Smoke | A typical username, `Alice_123` | `true` |
| Positive | Lowercase, uppercase, mixed case, digits after the first letter, underscores | `true` |
| Boundary | Lengths 0, 1, 2, 3, 4, 19, 20, 21 | Only lengths 3–20 return `true` |
| Negative | A digit or underscore at the start; spaces, punctuation, non-Latin letters, emoji, and control characters | `false` |
| Username edits | Add a leading space, a trailing space, or an allowed suffix | Spaces: `false`; allowed suffix: `true` |
| Robustness | Missing argument, null, numbers, booleans, arrays, objects, boxed strings, functions, symbols, bigint | `false`, no exception |
| Robustness | An object whose `toString()` throws | `false`, without calling `toString()` |

**Boundary Value Analysis:** lengths 2/3/4 and 19/20/21 cover the values immediately
below, at, and above the permitted limits. Lengths 0 and 1 cover empty and very
short inputs. These strings contain only valid letters to isolate the length rule.

## Test suite architecture

```text
src/isValidUsername.js        Function under test
test/isValidUsername.test.js  Mocha suites and Chai assertions
package.json                 Dependencies and test commands
package-lock.json            Exact dependency versions
```

The **Smoke** suite contains one test of a typical valid username. It checks that
the function can be called successfully. The **Domain** suite contains 48 tests
that verify the business rules, boundaries, invalid formats, and invalid data
types. Chai's `expect` assertions compare actual results with expected values.

Input tables generate individual test cases dynamically through `for...of` loops.
Each case has a separate name in the Mocha report. Expected results are defined in
the test data independently of the implementation.

The username-edit group uses **`beforeEach`** to restore a valid username before
each test, preventing changes from carrying over between cases. All test data is
held in memory; no external resources require teardown. The tested function is
synchronous and requires no mocks or external services.

## Verification

Verified with Node.js 24.15.0, Mocha 12.0.3, and Chai 6.3.0:

- Clean installation using `npm ci` succeeded.
- `npm test`: **49 passing**.
- `npm run test:smoke`: **1 passing**.
- `npm run test:domain`: **48 passing**.
- Both JavaScript files passed `node --check`.

The last dependency audit reported three moderate findings in Mocha's development
dependency chain (`mocha`, `glob`, and `minimatch`). The validation function has no
runtime dependencies.

## References

- [Mocha lifecycle hooks](https://mochajs.org/features/hooks/)
- [Chai with JavaScript modules](https://www.chaijs.com/guide/using-chai-with-esm-and-plugins/)
