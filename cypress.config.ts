import { defineConfig } from "cypress";
import * as fs from "fs";
import * as path from "path";

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      const dir = path.join(__dirname, "logs");
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir);
      }
      // implement node event listeners here
      on("task", {
        // Task to log messages to a file
        log(message) {
          const logsPath = path.join(dir, "cypress.log");

          // Append the message to the file
          fs.appendFileSync(logsPath, `${message}\n`, { flag: "a+" });

          return null;
        },
      });
    },
  },
});
