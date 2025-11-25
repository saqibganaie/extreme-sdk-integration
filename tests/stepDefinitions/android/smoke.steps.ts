import { Given, When, Then } from "@wdio/cucumber-framework";
import { expect } from "chai";

Given("the app is launched", async () => {
  await browser.pause(1000);
});

When("I wait for 5 seconds", async () => {
  await browser.pause(5000);
});

Then("the app should still be running", async () => {
  let isAlive = true;
  try {
    const activity = await driver.getCurrentActivity(); // Android
    isAlive = !!activity;
  } catch (err) {
    isAlive = false;
  }
  expect(isAlive, "Expected the app / session to still be alive after wait").to.be
    .true;
});
