import { render, screen } from "@testing-library/react";
import UserTable from "./UserTable";
import fetchMock from "jest-fetch-mock";

describe("UserTable component", () => {
  beforeEach(() => {
    fetchMock.resetMocks();
  });

  test("fetches and renders a table of users", async () => {
    const mockUsers = [
      {
        id: 1,
        name: "John Doe",
        email: "john@test.com",
        phone: "123-456",
      },
      {
        id: 2,
        name: "Jane Smith",
        email: "jane@test.com",
        phone: "789-012",
      },
    ];

    fetchMock.mockResponseOnce(JSON.stringify(mockUsers));

    render(<UserTable />);

    // Wait for rows to appear (async rendering)
    const rows = await screen.findAllByTestId("user-row");

    expect(rows).toHaveLength(2);

    // Verify content
    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("Jane Smith")).toBeInTheDocument();
  });
});
