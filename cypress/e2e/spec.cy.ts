import { IRace } from "../../src/interfaces";
import { parseTimeToDate } from "../../src/utils";

const racingLink = /^greyhound-racing\/market\/(1.[0-9]+)$/;
const timeRegex = /^([0-9]{2}):([0-9]{2})$/;

describe("template spec", () => {
  it("passes", () => {
    // Custom user agent string
    const customUserAgent =
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/85.0.4183.121 Safari/537.36";

    cy.visit(
      "https://www.betfair.com/exchange/plus/en/greyhound-racing-betting-4339",
      {
        headers: {
          "user-agent": customUserAgent,
        },
      }
    );

    // Wait until the document is fully loaded
    cy.window().its("document.readyState").should("eq", "complete");

    cy.wait(3000);

    const races: Array<IRace> = [];

    // Start from a parent element and traverse to children
    cy.get("a") // Start from the body element
      .each(($el, index) => {
        // Log the element and its index in the DOM tree
        const href = $el.attr("href");
        const matches = href?.match(racingLink);

        if (matches) {
          const text = $el.text().trim();
          const timeMatches = text.match(timeRegex);
          if (timeMatches) {
            const dobj = parseTimeToDate(text);
            if (dobj > new Date()) {
              races.push({
                market: matches[1],
                text,
                date: dobj.toString(),
              });
            }
          }
        }
      })
      .then(() => {
        cy.log(JSON.stringify(races));
        races.sort((a, b) => {
          return parseTimeToDate(a.text) > parseTimeToDate(b.text) ? 1 : -1;
        });
        cy.log(JSON.stringify(races));
        cy.writeFile("races.json", races);
      });
  });
});
