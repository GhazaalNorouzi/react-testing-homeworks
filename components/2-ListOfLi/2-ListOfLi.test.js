import { render, screen } from "@testing-library/react";
import ListOfLi from "./ListOfLi";

describe("ListOfLi component", () => {
  test("renders correct number of list items", () => {
    const usernames = ["john", "sam", "jasem", "tom"];

    render(<ListOfLi usernames={usernames} />);

    const listItems = screen.getAllByRole("listitem");

    expect(listItems).toHaveLength(4);
  });
});
