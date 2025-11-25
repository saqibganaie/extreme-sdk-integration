import specDetails from "./spec-details.json";

export let parallelAndroid: any = [
  {
    platformName: "Android",
    "appium:deviceName": "Samsung Galaxy S23 Ultra",
    "appium:os_version": "13.0",
    "appium:newCommandTimeout": 600,
    "bstack:options": {
      projectName: "EP1 Android Mobile Automation",
      buildName: "Android App Build",
      sessionName: "Android Regression Testing in Parallel-1 - Google Pixel",
      realMobile: true,
      appiumVersion: "2.0.1",
      networkLogs: true,
    },
    specs: specDetails.emulatorDevice2.specs,
    user: process.env.BROWSERSTACK_USERNAME || "",
    key: process.env.BROWSERSTACK_ACCESS_KEY || "",
    hostname: "hub-cloud.browserstack.com",
    port: 443,
    path: "/wd/hub",
    connectionRetryTimeout: 300000,
    connectionRetryCount: 10,
  },
];

export let parallelIOS: any = [
  {
    platformName: "iOS",
    "appium:deviceName": "iPhone 16",
    "appium:os_version": "18",
    "appium:newCommandTimeout": 600,
    "bstack:options": {
      projectName: "EP1 iOS Mobile Automation",
      buildName: "iOS App Build",
      sessionName: "iOS Regression Testing in Parallel-1 - iPhone 16",
      realMobile: true,
      appiumVersion: "2.0.1",
      networkLogs: true,
    },
    specs: specDetails.emulatorDevice2.specs,
    user: process.env.BROWSERSTACK_USERNAME || "",
    key: process.env.BROWSERSTACK_ACCESS_KEY || "",
    hostname: "hub-cloud.browserstack.com",
    port: 443,
    path: "/wd/hub",
    connectionRetryTimeout: 300000,
    connectionRetryCount: 10,
  },
];

export let squentialAndroid: any = [
  {
    platformName: "Android",
    "appium:deviceName": "Google Pixel 9",
    "appium:os_version": "15.0",
    "appium:newCommandTimeout": 600,
    "bstack:options": {
      projectName: "EP1 Android Mobile Automation",
      buildName: "Android App Build",
      sessionName: "Android Sequential Run - Google Pixel",
      realMobile: true,
      appiumVersion: "2.0.1",
      networkLogs: true,
    },
    specs: specDetails.emulatorDevice1.specs,
    user: process.env.BROWSERSTACK_USERNAME || "",
    key: process.env.BROWSERSTACK_ACCESS_KEY || "",
    hostname: "hub-cloud.browserstack.com",
    port: 443,
    path: "/wd/hub",
    connectionRetryTimeout: 300000,
    connectionRetryCount: 10,
  },
];

export let squentialIOS: any = [
  {
    platformName: "iOS",
    "appium:deviceName": "iPhone 16",
    "appium:os_version": "18",
    "appium:newCommandTimeout": 600,
    "bstack:options": {
      projectName: "EP1 iOS Mobile Automation",
      buildName: "iOS App Build",
      sessionName: "iOS Sequential Run - iPhone 16",
      realMobile: true,
      appiumVersion: "2.0.1",
      networkLogs: true,
    },
    specs: specDetails.emulatorDevice1.specs,
    user: process.env.BROWSERSTACK_USERNAME || "",
    key: process.env.BROWSERSTACK_ACCESS_KEY || "",
    hostname: "hub-cloud.browserstack.com",
    port: 443,
    path: "/wd/hub",
    connectionRetryTimeout: 300000,
    connectionRetryCount: 10,
  },
];
