'use strict';

const green = '\x1b[32m';
const red = '\x1b[31m';
const reset = '\x1b[0m';

class JestMinimalReporter {
  onRunComplete(_contexts, results) {
    const { numPassedTests, numFailedTests, numTotalTests } = results;

    console.log(''); // ensure first test is on the next line after "Determining test suites to run..."

    for (const fileResult of results.testResults) {
      for (const test of fileResult.testResults) {
        const name = test.ancestorTitles.concat(test.title).join(' > ');
        const passed = test.status === 'passed';
        const symbol = passed ? '✓' : '✗';
        const color = passed ? green : red;
        console.log(`  ${color}${symbol}${reset} ${name}`);
      }
    }

    if (numFailedTests === 0) {
      console.log(`\n${green}Passed (${numPassedTests}/${numTotalTests})${reset}`);
    } else {
      console.log(`\n${red}Failed (${numPassedTests} passed, ${numFailedTests} failed)${reset}`);
      process.exitCode = 1;
    }
  }
}

module.exports = JestMinimalReporter;
