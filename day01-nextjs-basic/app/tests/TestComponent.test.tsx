import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import TestComponent from "./TestComponent";

test("TestComponentと表示されていること", () => {
  render(<TestComponent />);
  expect(screen.getByText("TestComponent")).toBeInTheDocument();
});
