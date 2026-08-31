import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  global.fetch = jest.fn((url) =>
    Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve(
          url.includes("country")
            ? [{ id: "1", name: "India" }]
            : [
                {
                  id: "7",
                  name: "Avery Cole",
                  email: "avery@example.com",
                  mobile: "9876543210",
                  country: "India",
                },
              ],
        ),
    }),
  );
});

test("loads employees and validates required form details", async () => {
  render(<App />);
  expect(await screen.findByText("Avery Cole")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /add employee/i }));
  fireEvent.click(screen.getByRole("button", { name: /create employee/i }));
  await waitFor(() =>
    expect(screen.getByText("Enter a valid email address")).toBeInTheDocument(),
  );
  expect(screen.getAllByText("This field is required")).toHaveLength(3);
});

test("opens a confirmation before deleting an employee", async () => {
  render(<App />);
  await screen.findByText("Avery Cole");
  fireEvent.click(screen.getByRole("button", { name: /delete avery cole/i }));
  expect(screen.getByText("Delete employee?")).toBeInTheDocument();
  expect(screen.getByText(/permanently remove/i)).toBeInTheDocument();
});
