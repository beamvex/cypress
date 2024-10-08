import { defineConfig } from "cypress";
import { flow } from "cypress/types/lodash";
import * as fs from "fs";
import * as path from "path";

export default defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      const dir = path.join(__dirname, "logs");
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir);
      }
      const logsPath = path.join(dir, "cypress.log");

      fs.writeFileSync(logsPath, "");

      fs.appendFileSync(
        logsPath,
        `######################################################################
        ########### CYPRESS LOGGER 2024 #########################
        `,
        { flag: "a+" }
      );

      // implement node event listeners here
      on("task", {
        // Task to log messages to a file
        log(message) {
          // Append the message to the file
          fs.appendFileSync(logsPath, `${JSON.stringify(message)}\n`, {
            flag: "a+",
          });

          return null;
        },
      });
    },
  },
});
