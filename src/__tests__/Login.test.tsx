import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import Login from "../pages/Login";
import { useAuthStore } from "../store/authStore";

describe("Login Component", () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
  });

  it("should reject passwords shorter than 6 characters", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <Login />
      </MemoryRouter>,
    );

    await user.type(
      screen.getByLabelText(/email address/i),
      "test@example.com",
    );

    await user.type(screen.getByLabelText(/password/i), "123");

    await user.click(screen.getByRole("button", { name: "Login" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Password must contain at least 6 characters.",
    );
  });
});
