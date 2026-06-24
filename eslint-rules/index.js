'use strict';

module.exports = {
  rules: {
    'enforce-locator-precedence': require('./rules/enforce-locator-precedence'),
    'no-xpath-selectors': require('./rules/no-xpath-selectors'),
    'no-direct-playwright-calls-in-tests': require('./rules/no-direct-playwright-calls-in-tests'),
  },
};
