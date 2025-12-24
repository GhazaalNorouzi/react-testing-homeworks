// explain the difference between getBy, findBy, queryBy:
// 1. getBy

// Use when: You expect the element to exist immediately.

// Returns: The element if found.

// Throws: An error if the element does not exist.

// Not async.

// Example:
render(<button>Click me</button>);

// Succeeds
const button = screen.getByText("Click me");
expect(button).toBeInTheDocument();

// Fails and throws error if not found
screen.getByText("Nonexistent");

// 2. queryBy

// Use when: You want to check if an element exists or not, without throwing an error.

// Returns: The element if found, otherwise null.

// Not async.

// Example:

render(<div />);

// Returns null if element not found
const button = screen.queryByText("Click me");
expect(button).toBeNull();

// 3. findBy

// Use when: You expect the element to appear asynchronously (e.g., after an API call, setTimeout, or state change).

// Returns: A Promise that resolves to the element.

// Throws: If the element does not appear within a timeout.

// Example:

render(<AsyncComponent />);

const button = await screen.findByText("Loaded!");
expect(button).toBeInTheDocument();
