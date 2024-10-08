import { parseTimeToDate } from "../../src/utils";

const racingLink = /^greyhound-racing\/market\/(1.[0-9]+)$/;
const timeRegex = /^([0-9]{2}):([0-9]{2})$/;

describe("template spec", () => {
  it("can reac races", () => {
    const customUserAgent =
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/85.0.4183.121 Safari/537.36";

    cy.visit(
      "https://www.betfair.com/exchange/plus/greyhound-racing/market/1.234143851",
      {
        headers: {
          "user-agent": customUserAgent,
        },
      }
    );

    cy.wait(30000);
  });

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
              cy.task("log", {
                market: matches[1],
                text,
                date: dobj.toString(),
              });
            }
          }
        }
      });
  });
});
