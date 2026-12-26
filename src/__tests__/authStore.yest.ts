import { describe, expect, it, beforeEach } from "vitest";
import { useAuthStore } from "../store/authStore";

describe("Authentication Store", () => {
    beforeEach(() => {
        useAuthStore.getState().logout();
    });

    it("should log in a user successfully", async () => {
        await useAuthStore.getState().login(
            "test@example.com",
            "password123"
        );

        const state = useAuthStore.getState();

        expect(state.isAuthenticated).toBe(true);
        expect(state.userEmail).toBe("test@example.com");
        expect(state.token).not.toBeNull();
    });

    it("should log out a user successfully", async () => {
        await useAuthStore.getState().login(
            "test@example.com",
            "password123"
        );

        useAuthStore.getState().logout();
        const state = useAuthStore.getState();

        expect(state.isAuthenticated).toBe(false);
        expect(state.userEmail).toBeNull();
        expect(state.token).toBeNull();
    });
});