import { render } from "@testing-library/react";
import { axe } from "jest-axe";
import InvoiceListSkeleton from "./InvoiceListSkeleton";

describe("InvoiceListSkeleton", () => {
  it("renders default 3 rows when rows is omitted", () => {
    const { container } = render(<InvoiceListSkeleton />);
    const list = container.querySelector("ul");
    expect(list).toBeTruthy();
    expect(list.children).toHaveLength(3);
  });

  it("renders exactly the requested number of rows", () => {
    const { container } = render(<InvoiceListSkeleton rows={5} />);
    const list = container.querySelector("ul");
    expect(list.children).toHaveLength(5);
  });

  it("renders no rows for rows={0} while keeping the list present", () => {
    const { container } = render(<InvoiceListSkeleton rows={0} />);
    const list = container.querySelector("ul");
    expect(list).toBeTruthy();
    expect(list.children).toHaveLength(0);
    // The list itself must still carry the loading semantics even with no rows,
    // since consumers may render this state while the row count is still unknown.
    expect(list.getAttribute("aria-busy")).toBe("true");
    expect(list.getAttribute("aria-label")).toBe(
      "Loading investable invoices"
    );
  });

  it("has aria-busy true", () => {
    const { container } = render(<InvoiceListSkeleton />);
    expect(
      container.querySelector("ul").getAttribute("aria-busy")
    ).toBe("true");
  });

  it("has descriptive aria-label", () => {
    const { container } = render(<InvoiceListSkeleton />);
    expect(
      container.querySelector("ul").getAttribute("aria-label")
    ).toBe("Loading investable invoices");
  });

  it("each row has animate-pulse class", () => {
    const { container } = render(<InvoiceListSkeleton rows={2} />);
    const items = container.querySelectorAll("li");
    expect(items).toHaveLength(2);
    items.forEach((item) => {
      expect(item.className).toContain("animate-pulse");
    });
  });

  it("each row contains the issuer/status placeholder block", () => {
    const { container } = render(<InvoiceListSkeleton rows={4} />);
    const items = container.querySelectorAll("li");
    expect(items).toHaveLength(4);
    items.forEach((item) => {
      // First child row mirrors the real card's issuer name + status badge pair:
      // a wide rectangular block (issuer) next to a pill-shaped block (status).
      const headerRow = item.firstElementChild;
      expect(headerRow).toBeTruthy();
      expect(headerRow.className).toContain("justify-between");

      const [issuerPlaceholder, statusPlaceholder] = headerRow.children;
      expect(headerRow.children).toHaveLength(2);
      expect(issuerPlaceholder.className).toContain("w-36");
      expect(statusPlaceholder.className).toContain("rounded-full");
    });
  });

  it("each row contains the amount/yield/maturity placeholder block", () => {
    const { container } = render(<InvoiceListSkeleton rows={4} />);
    const items = container.querySelectorAll("li");
    expect(items).toHaveLength(4);
    items.forEach((item) => {
      // Second child row mirrors the real card's three data columns
      // (amount, yield, due date) so a future refactor can't silently drop one.
      const detailsRow = item.children[1];
      expect(detailsRow).toBeTruthy();
      expect(detailsRow.className).toContain("flex");
      expect(detailsRow.children).toHaveLength(3);

      const [amountPlaceholder, yieldPlaceholder, dueDatePlaceholder] =
        detailsRow.children;
      expect(amountPlaceholder.className).toContain("w-24");
      expect(yieldPlaceholder.className).toContain("w-16");
      expect(dueDatePlaceholder.className).toContain("w-28");
    });
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<InvoiceListSkeleton />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
