/**
 * ⚠️ DO NOT REWRITE THIS TEST.
 *
 * It checks the contract every entry of `IGNORED_ADVISORIES` keeps,
 * and holds whether the list is empty or full.
 * Letting an advisory through, or removing one, never calls for a change here.
 * If this test fails, fix the entry, not the test.
 */

import IGNORED_ADVISORIES from '../../../../scripts/stopgap-audit/IGNORED_ADVISORIES.js'

describe('IGNORED_ADVISORIES', () => {
  describe('default export', () => {
    describe('should be an array', () => {
      test('whichever advisories it lets through', () => {
        expect(IGNORED_ADVISORIES)
          .toBeInstanceOf(Array)
      })
    })

    describe('should carry what the audit reads in every entry', () => {
      const cases = [
        { field: 'id' },
        { field: 'package' },
        { field: 'path' },
        { field: 'reason' },
        { field: 'removeWhen' },
      ]

      test.each(cases)('field: $field as text', ({ field }) => {
        expect(IGNORED_ADVISORIES)
          .not
          .toContainEqual(
            expect
              .not
              .objectContaining({
                [field]: expect.stringMatching(/./u),
              })
          )
      })
    })
  })
})
