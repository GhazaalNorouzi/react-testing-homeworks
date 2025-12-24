import { render, screen } from "@testing-library/react";
import Text from "./Text";

describe("Text component", () => {
  test('renders the text "Welcome To APS"', () => {
    render(<Text headingText="Test Heading" />);

    const paragraph = screen.getByText("Welcome To APS");
    expect(paragraph).toBeInTheDocument();
  });

  test("renders heading with provided headingText prop", () => {
    render(<Text headingText="My Custom Heading" />);

    const heading = screen.getByRole("heading", {
      level: 2,
      name: "My Custom Heading",
    });

    expect(heading).toBeInTheDocument();
  });
});
