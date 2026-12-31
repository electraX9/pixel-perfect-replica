import { describe, expect, it } from "vitest";
import { LiquidNavigationQueue } from "@/lib/liquid-navigation";

describe("Liquid navigation queue", () => {
  it("never starts overlapping transitions", () => {
    const queue = new LiquidNavigationQueue();
    expect(queue.request({ id: "projects", history: "push" })).toEqual({
      id: "projects",
      history: "push",
    });
    expect(queue.request({ id: "about", history: "push" })).toBeNull();
  });

  it("keeps only the latest destination during rapid navigation", () => {
    const queue = new LiquidNavigationQueue();
    queue.request({ id: "projects", history: "push" });
    queue.request({ id: "about", history: "push" });
    queue.request({ id: "contact", history: "push" });
    expect(queue.complete()).toEqual({ id: "contact", history: "push" });
    expect(queue.complete()).toBeNull();
    expect(queue.request({ id: "home", history: "push" })).toEqual({ id: "home", history: "push" });
  });

  it("preserves back and forward navigation without pushing new history", () => {
    const queue = new LiquidNavigationQueue();
    queue.request({ id: "contact", history: "push" });
    queue.request({ id: "projects", history: "none" });
    expect(queue.complete()).toEqual({ id: "projects", history: "none" });
  });

  it("clears pending transitions when unmounted", () => {
    const queue = new LiquidNavigationQueue();
    queue.request({ id: "projects", history: "push" });
    queue.request({ id: "about", history: "push" });
    queue.reset();
    expect(queue.complete()).toBeNull();
    expect(queue.request({ id: "home", history: "none" })).toEqual({ id: "home", history: "none" });
  });
});
