import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("App", () => {
  it("increments the count on click", async () => {
    const user = userEvent.setup();
    render(<App />);

    const button = screen.getByRole("button", { name: /count is/i });
    await user.click(button);

    expect(button).toHaveTextContent("Count is 1");
  });
});
