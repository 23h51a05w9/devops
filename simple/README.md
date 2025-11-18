=== README.md ===
# Simple JS + Selenium Example


## Prerequisites
- Node.js (v16+ recommended)
- Google Chrome installed


## Setup
1. Save the files shown in this project structure.
2. From the project root run:


```bash
npm install
```


This installs `express` (to serve the page), `selenium-webdriver` and `chromedriver`.


## Run the app
Start the static server:


```bash
npm start
```


Open http://localhost:3000 in your browser to see the counter.


## Run the Selenium test
With the server running (in a separate terminal), run:


```bash
npm test
```


The test will launch Chrome, click the increment button, and assert that the counter changes from `0` to `1`.






// End of project files