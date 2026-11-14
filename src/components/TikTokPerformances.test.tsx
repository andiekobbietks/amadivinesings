import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import TikTokPerformances from "./TikTokPerformances";

describe("TikTokPerformances", () => {
  it("renders only the three selected posts with autoplay disabled", () => {
    const { container } = render(<TikTokPerformances />);
    const players = Array.from(container.querySelectorAll("iframe"));
    const playerUrls = players.map((player) => new URL(player.src));

    expect(players).toHaveLength(3);
    expect(playerUrls.map((url) => url.pathname.split("/").pop())).toEqual([
      "7646482757291576599",
      "7511755606022196502",
      "7549704789144112407",
    ]);
    expect(playerUrls.every((url) => url.searchParams.get("autoplay") === "0")).toBe(true);
  });
});
