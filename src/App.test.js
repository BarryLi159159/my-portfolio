import React, { act } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";

test("portfolio links, research entries and project disclosures", () => {
  global.IS_REACT_ACT_ENVIRONMENT = true;
  const container = document.createElement("div");
  const root = createRoot(container);
  try {
    act(() => root.render(<App/>));
    expect(container.querySelector("h1").textContent).toBe("Chenhao Li");
    expect(container.querySelector("a[download]").getAttribute("href")).toMatch(/Chenhao-Li-CV.pdf$/);
    const links = container.querySelectorAll("nav a");
    expect(links).toHaveLength(4);
    expect(links[0].protocol).toBe("mailto:");
    const entries = container.querySelectorAll("#research article");
    expect(entries).toHaveLength(5);
    for (const entry of [entries[0], entries[1]]) {
      expect(entry.querySelector("em").textContent).toBe("Under Review at RSS 2027");
      expect(entry.querySelector("a, .authors, .links")).toBeNull();
      expect(entry.querySelector("p").textContent).not.toMatch(/RSS|submission|[0-9%]/i);
    }
    const swing = container.querySelector('a[aria-label="DeformX project website"] video');
    expect(swing.autoplay && swing.muted && swing.loop && swing.playsInline).toBe(true);
    expect(container.querySelector("header").textContent).toContain("I work on whole-body manipulation.");
    const ditto = container.querySelector('a[href="https://arxiv.org/abs/2610.00781"]').closest("article");
    expect(ditto.querySelector(".venue").textContent).toBe("Under Review at ICRA 2027");
    expect(ditto.querySelector(".venue + .workshops em").textContent).toBe(
      "Accepted at Dex-CoRL 2026 Workshop & HumanRLI 2026 Workshop"
    );
    expect(container.querySelectorAll(".workshops")).toHaveLength(1);
    expect(ditto.querySelector(".media a").href).toBe("https://tml.stanford.edu/ditto-x/");
    expect(ditto.querySelector(".media video").loop).toBe(true);
    expect(ditto.querySelector("strong").textContent).toBe("Chenhao Li");
    expect(ditto.querySelector(".links").textContent).toBe("paper | website");
    expect(ditto.querySelector(".links a:last-child").href).toBe("https://tml.stanford.edu/ditto-x/");
    expect(container.querySelectorAll(".project .media")).toHaveLength(2);
    expect(container.textContent).not.toContain("Hand Pose Tracking");
    expect(entries[2]).toBe(ditto);
    expect(container.querySelector("#research").textContent).not.toContain("Real2Sim");
    expect(container.querySelectorAll(".publication strong")).toHaveLength(3);
    const projects = container.querySelectorAll("details");
    expect(projects).toHaveLength(2);
    projects.forEach(project => {
      project.querySelector("summary").click();
      expect(project.open).toBe(true);
      expect(project.querySelector("article a").href).toMatch(/^https:/);
    });
  } finally {
    act(() => root.unmount());
    delete global.IS_REACT_ACT_ENVIRONMENT;
  }
});
