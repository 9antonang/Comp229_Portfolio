import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Contact from "./Contact";

describe("Contact page", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  it("submits contact details and confirms success", async () => {
    fetch.mockResolvedValue({
      ok: true,
      json: async () => ({ _id: "contact-1" }),
    });

    render(<Contact />);
    fireEvent.change(screen.getByLabelText("First name"), { target: { value: "Anton" } });
    fireEvent.change(screen.getByLabelText("Last name"), { target: { value: "Ang" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "anton@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByRole("status")).toHaveTextContent("Thanks!");
    expect(fetch).toHaveBeenCalledWith("/api/contacts", expect.objectContaining({
      method: "POST",
      body: JSON.stringify({
        firstname: "Anton",
        lastname: "Ang",
        email: "anton@example.com",
        message: "Hello",
      }),
    }));
    expect(screen.getByLabelText("First name")).toHaveValue("");
  });

  it("shows the API error when a submission is rejected", async () => {
    fetch.mockResolvedValue({
      ok: false,
      json: async () => ({ message: "Unable to save contact." }),
    });

    render(<Contact />);
    fireEvent.change(screen.getByLabelText("First name"), { target: { value: "Anton" } });
    fireEvent.change(screen.getByLabelText("Last name"), { target: { value: "Ang" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "anton@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByRole("status")).toHaveTextContent("Unable to save contact.");
  });
});
