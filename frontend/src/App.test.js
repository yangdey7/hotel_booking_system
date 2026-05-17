import { render, screen, waitFor } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  localStorage.clear();
  global.fetch = jest.fn((url) => {
    const requestUrl = String(url);

    if (requestUrl.includes("/rooms")) {
      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve([
            {
              roomID: "room-1",
              roomNumber: "101",
              type: "Deluxe King Room",
              price: 180,
              capacity: 2,
              isAvailable: true,
              thumbnailImage: null,
            },
          ]),
      });
    }

    return Promise.resolve({
      ok: true,
      json: () => Promise.resolve([]),
    });
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

test("renders the hotel booking home page", async () => {
  render(<App />);

  expect(
    screen.getByRole("link", { name: /Hotel Booking System/i })
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Rooms/i })).toBeInTheDocument();

  await waitFor(() => {
    expect(screen.getByText(/Deluxe King Room/i)).toBeInTheDocument();
  });
});
