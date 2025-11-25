import * as capabilitiesExecuters from "./config/capabilities/capability-details"; // Import capabilities

const desiredLanguage = process.argv.includes("language")
  ? process.argv[process.argv.indexOf("language") + 1]
  : "English";
const desiredCapabilities = process.argv[process.argv.length - 3];
const desiredDevice = process.argv[process.argv.length - 4];
const platform = process.argv.includes("IOS") ? "ios" : "android";

let baseEmulator;
let numberOfInstances;

// Select capabilities
switch (desiredCapabilities) {
  case "Parallel":
    baseEmulator =
      desiredDevice == "Android"
        ? capabilitiesExecuters.parallelAndroid
        : capabilitiesExecuters.parallelIOS;
    numberOfInstances = 2;
    break;

  case "Sequential":
    baseEmulator =
      desiredDevice == "Android"
        ? capabilitiesExecuters.squentialAndroid
        : capabilitiesExecuters.squentialIOS;
    numberOfInstances = 1;
    break;
}

export const config = {
  autoCompileOpts: {
    autoCompile: true,
    tsNodeOpts: {
      transpileOnly: true,
      project: "tsconfig.json",
    },
  },

  exclude: [],

  maxInstances: numberOfInstances,
  capabilities: baseEmulator,

  logLevel: "info",
  bail: 0,
  baseUrl: "",
  waitforTimeout: 120000,
  connectionRetryTimeout: 360000,
  connectionRetryCount: 10,

  services: [
    [
      "browserstack",
      {
        accessibility: false,
        buildIdentifier: "${BUILD_NUMBER}",
        browserstackLocal: false,
        opts: {
          forcelocal: false,
        },
        app: "YOUR_APP_HASH_ID_ON_BROWSERSTACK",
      },
    ],
  ],

  framework: "cucumber",

  // ⬇️ reporters removed

  cucumberOpts: {
    require: [`./tests/stepDefinitions/${platform}/**/*.steps.ts`],
    backtrace: false,
    dryRun: false,
    failFast: false,
    snippets: true,
    source: true,
    strict: false,
    tagExpression: "",
    timeout: 7200000,
    ignoreUndefinedDefinitions: false,
  },

  beforeSession: function (
    config: { cucumberOpts: { tagExpression?: any } },
    capabilities: any,
    specs: any
  ) {
    const languageArg = process.argv.find((arg) =>
      arg.startsWith("--language=")
    );
    const allLanguages =
      languageArg && languageArg.split("=")[1] === "allLanguages";
    const desiredTagArg = process.argv.find((arg) => arg.startsWith("--tag="));
    const allTag = process.argv.includes("--tag=All");

    let desiredTag = "All";
    let desiredLanguage = "";

    if (desiredTagArg) {
      desiredTag = desiredTagArg.split("=")[1];
    }

    if (allLanguages) {
      desiredLanguage = "allLanguages";
    } else if (languageArg) {
      desiredLanguage = languageArg.split("=")[1];
    }

    if (allTag && allLanguages) {
      process.env.DESIRED_TAG = "All";
      process.env.DESIRED_LANGUAGE = "allLanguages";
    } else if (allTag) {
      process.env.DESIRED_TAG = "All";
      process.env.DESIRED_LANGUAGE = desiredLanguage;
    } else if (allLanguages) {
      process.env.DESIRED_TAG = desiredTag;
      process.env.DESIRED_LANGUAGE = "allLanguages";
    } else {
      process.env.DESIRED_TAG = desiredTag;
      process.env.DESIRED_LANGUAGE = desiredLanguage;
    }

    config.cucumberOpts = config.cucumberOpts || {};

    if (desiredTag !== "All" && desiredLanguage) {
      config.cucumberOpts.tagExpression = `(@${desiredTag} and @${desiredLanguage})`;
    } else if (desiredTag !== "All") {
      config.cucumberOpts.tagExpression = `@${desiredTag}`;
    } else {
      config.cucumberOpts.tagExpression = "";
    }
  },
};
