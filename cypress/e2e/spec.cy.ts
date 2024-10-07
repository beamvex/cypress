const racingLink = /^\/greyhound-racing\/market\/1.[0-9]+$/;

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

    // Start from a parent element and traverse to children
    cy.get("a") // Start from the body element
      .each(($el, index) => {
        // Log the element and its index in the DOM tree
        const href = $el.attr("href");
        const matches = href?.match(racingLink);

        const text = $el.text();
        cy.task("log", `Element index: ${index}, href: ${href} text: ${text}`);
      });
  });
});
