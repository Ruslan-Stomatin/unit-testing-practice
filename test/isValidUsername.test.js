import { beforeEach, describe, it } from 'mocha';
import { expect } from 'chai';
import { isValidUsername } from '../src/isValidUsername.js';

describe('isValidUsername', function () {
  describe('Smoke', function () {
    it('accepts a typical registration username', function () {
      expect(isValidUsername('Alice_123')).to.equal(true);
    });
  });

  describe('Domain', function () {
    describe('positive: allowed username formats', function () {
      const validUsernames = [
        'alice',
        'ALICE',
        'Alice',
        'a12',
        'user_name',
        'a__',
      ];

      for (const username of validUsernames) {
        it(`accepts ${JSON.stringify(username)}`, function () {
          expect(isValidUsername(username)).to.equal(true);
        });
      }
    });

    describe('boundary: username length', function () {
      const lengthScenarios = [
        { length: 0, expected: false },
        { length: 1, expected: false },
        { length: 2, expected: false },
        { length: 3, expected: true },
        { length: 4, expected: true },
        { length: 19, expected: true },
        { length: 20, expected: true },
        { length: 21, expected: false },
      ];

      for (const { length, expected } of lengthScenarios) {
        it(`returns ${expected} for ${length} characters`, function () {
          const username = 'a'.repeat(length);
          expect(isValidUsername(username)).to.equal(expected);
        });
      }
    });

    describe('negative: forbidden username formats', function () {
      const invalidUsernames = [
        { description: 'a digit at the start', value: '1alice' },
        { description: 'an underscore at the start', value: '_alice' },
        { description: 'an internal space', value: 'ali ce' },
        { description: 'only spaces', value: '   ' },
        { description: 'a hyphen', value: 'alice-1' },
        { description: 'a dot', value: 'alice.1' },
        { description: 'a Cyrillic letter', value: 'al\u0438ce' },
        { description: 'an accented letter', value: 'al\u00e9ce' },
        { description: 'an emoji', value: 'alice\u{1F600}' },
        { description: 'a tab', value: 'ali\tce' },
        { description: 'an internal newline', value: 'ali\nce' },
        { description: 'a trailing newline', value: 'alice\n' },
        { description: 'a carriage return', value: 'alice\r' },
        { description: 'a null character', value: 'ali\0ce' },
        { description: 'a non-breaking space', value: 'ali\u00a0ce' },
      ];

      for (const { description, value } of invalidUsernames) {
        it(`rejects ${description}`, function () {
          expect(isValidUsername(value)).to.equal(false);
        });
      }
    });

    describe('username edits: lifecycle hook', function () {
      let username;

      beforeEach('restore a valid username before each edit', function () {
        username = 'Alice_123';
      });

      it('rejects adding a leading space', function () {
        username = ` ${username}`;
        expect(isValidUsername(username)).to.equal(false);
      });

      it('rejects adding a trailing space', function () {
        username = `${username} `;
        expect(isValidUsername(username)).to.equal(false);
      });

      it('accepts adding an allowed suffix to a fresh username', function () {
        username = `${username}_new`;
        expect(isValidUsername(username)).to.equal(true);
      });
    });

    describe('robustness: invalid data types', function () {
      const invalidInputs = [
        { description: 'undefined', value: undefined },
        { description: 'null', value: null },
        { description: 'an integer', value: 123 },
        { description: 'NaN', value: NaN },
        { description: 'Infinity', value: Infinity },
        { description: 'true', value: true },
        { description: 'false', value: false },
        { description: 'an empty array', value: [] },
        { description: 'an array containing a valid username', value: ['alice'] },
        { description: 'an object', value: { username: 'alice' } },
        { description: 'a boxed string', value: new String('alice') },
        { description: 'a function', value: () => 'alice' },
        { description: 'a symbol', value: Symbol('alice') },
        { description: 'a bigint', value: 123n },
        {
          description: 'an object that throws when converted to a string',
          value: {
            toString() {
              throw new Error('Input must not be converted to a string');
            },
          },
        },
      ];

      for (const { description, value } of invalidInputs) {
        it(`returns false without throwing for ${description}`, function () {
          expect(() => isValidUsername(value)).not.to.throw();
          expect(isValidUsername(value)).to.equal(false);
        });
      }

      it('returns false when called without an argument', function () {
        expect(isValidUsername()).to.equal(false);
      });
    });
  });
});
