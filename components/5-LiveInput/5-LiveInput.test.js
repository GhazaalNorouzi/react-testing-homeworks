import { render, screen, fireEvent } from "@testing-library/react";
import LiveInput from "./LiveInput";

describe("LiveInput component", () => {
  test('renders input with placeholder "Enter a text"', () => {
    render(<LiveInput />);

    const input = screen.getByPlaceholderText("Enter a text");

    expect(input).toBeInTheDocument();
  });

  test("renders an h2 element", () => {
    render(<LiveInput />);

    const heading = screen.getByRole("heading", { level: 2 });

    expect(heading).toBeInTheDocument();
  });

  test("updates h2 text when user types in the input", () => {
    render(<LiveInput />);

    const input = screen.getByPlaceholderText("Enter a text");
    const heading = screen.getByRole("heading", { level: 2 });

    fireEvent.change(input, { target: { value: "Hello World" } });

    expect(heading).toHaveTextContent("Hello World");
  });
});
