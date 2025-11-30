# Load Testing with k6

## What is this?
This folder has load tests for different parts of the app. Load tests help to check if the app can handle lots of visitors at the same time without slowing down or breaking.

I use a tool called k6, which is free and easy to set up. Right now, we have a test for the homepage. More tests might be added here later for things like user logins or other pages.

## Before Running Any Test
Before you run a test, open the test file (like `load-homepage.js`) in a code editor. Look for a line with the website URL, such as:
```
const baseUrl = "example.com";
```
Change "example.com" to your app's real website URL, like "mytestapp.com" or "localhost:3000" if you're testing locally. This makes sure the test checks the right site.

## What do I need to run this?
- A computer with access to the terminal (command line).
- **k6 installed** (see below).

## How to Install k6
k6 is a tool for running load tests. Here's how to get it:

### On macOS (with Homebrew)
If you have Homebrew installed, run this in your terminal:
```
brew install k6
```
Check if it worked:
```
k6 version
```
You should see something like "k6 v0.48.0" printed out.

### On Windows or Linux
Go to the [k6 website](https://k6.io/docs/get-started/installation/) and follow the steps for your computer. It's quick and free!

## How to Run a Test
1. Follow the "Before Running Any Test" steps above to update the URL.
2. Open your terminal and go to the root folder of your project (where this README is).
3. Run a test, like this one for the homepage:
   ```
   k6 run ./test/k6/load-homepage.js
   ```
4. The test will start. It might take a few seconds or minutes to finish, depending on your settings. You'll see progress messages in the terminal.
5. After it ends, check the results – k6 will show things like response times and success rates.

## Extra Tips
- If the test fails or you see errors, make sure your app is running and the URL is correct.
- Look in this folder (`test/k6/`) for other test files as we add them.
- For more help with k6, visit [k6.io](https://k6.io).
