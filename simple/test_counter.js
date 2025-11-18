// Selenium test (Node.js). This script opens http://localhost:3000, clicks the button, and asserts the counter.
// Requirements: Node.js installed. From project root run `npm install`, then `npm start` in one terminal and
// in another terminal run `npm test`.


require('chromedriver'); // ensures chromedriver binary is available
const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');


(async function counterTest() {
let driver = await new Builder().forBrowser('chrome').build();
try {
await driver.get('http://localhost:3000/');


// wait for counter and button to be present
const counter = await driver.wait(until.elementLocated(By.id('counter')), 5000);
const button = await driver.wait(until.elementLocated(By.id('increment')), 5000);


// initial value should be '0'
let text = await counter.getText();
console.log('Initial counter text:', text);
assert.strictEqual(text, '0');


// click the button
await button.click();


// wait until counter updates to '1'
await driver.wait(async () => {
const t = await counter.getText();
return t === '1';
}, 3000);


text = await counter.getText();
console.log('Counter after click:', text);
assert.strictEqual(text, '1');


console.log('Test passed ✅');
} catch (err) {
console.error('Test failed ❌', err);
process.exitCode = 1;
} finally {
await driver.quit();
}
})();