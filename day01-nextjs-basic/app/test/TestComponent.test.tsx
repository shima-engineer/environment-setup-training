import { expect, test } from "vitest";
import { render } from "vitest-browser-react";
import TestComponent from "./TestComponent";

test("TestComponentというテキストが表示されていること", async () => {
  const screen = await render(<TestComponent />);

  expect(screen.getByText("TestComponent")).toBeInTheDocument();
});
