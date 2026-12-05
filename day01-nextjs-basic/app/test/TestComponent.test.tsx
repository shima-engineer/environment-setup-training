import { expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import TestComponent from "./TestComponent";

test("TestComponentというテキストが表示されていること", async () => {
  render(<TestComponent />);

  expect(screen.getByText("TestComponent")).toBeInTheDocument();
});
