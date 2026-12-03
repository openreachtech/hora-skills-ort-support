import IGNORED_ADVISORIES from '../../../../scripts/stopgap-audit/IGNORED_ADVISORIES.js'

describe('IGNORED_ADVISORIES', () => {
  describe('default export', () => {
    describe('should carry no entry', () => {
      test('when imported', () => {
        const received = IGNORED_ADVISORIES

        expect(received)
          .toEqual([])
      })
    })
  })
})
