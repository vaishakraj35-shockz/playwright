'use strict';

module.exports = {
  meta: {
    type: 'problem',
    docs: {
      description: 'Placeholder for disallowing direct Playwright calls in tests',
      recommended: false,
    },
    schema: [],
    messages: {
      notImplemented: 'Rule not implemented yet.',
    },
  },
  create() {
    return {};
  },
};
