describe("template spec", () => {
  it("passes", () => {
    cy.visit("https://www.betfair.com");

    // Start from a parent element and traverse to children
    cy.get("body") // Start from the body element
      .children() // Get all the direct children of the body
      .each(($el, index, $list) => {
        // Log the element and its index in the DOM tree
        cy.task("log", `Element index: ${index}, Tag: ${$el.prop("tagName")}`);

        // Example of finding nested children
        cy.wrap($el)
          .children() // Example: Find all divs inside each child
          .each(($childEl) => {
            cy.task("log", `Nested child tag: ${$childEl.prop("tagName")}`);
          });
      });
  });
});
