import { render, screen } from "@testing-library/react";
import Greet from "./Greet";

describe("Greet component", () => {
  test("renders correct text when no name prop is passed", () => {
    render(<Greet />);

    expect(screen.getByText("hello undefined")).toBeInTheDocument();
  });

  test("renders correct text when name prop is passed", () => {
    render(<Greet name="Sara" />);

    expect(screen.getByText("hello Sara")).toBeInTheDocument();
  });
});
