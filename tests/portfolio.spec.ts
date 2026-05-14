import { test, expect } from "@playwright/test";

// ── Group 1: Page Load & Structure ───────────────────────────────────────────

test.describe("Page Load & Structure", () => {
  test("home page loads with status 200 and html element", async ({ page }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toBeAttached();
  });

  test("page title is set and not empty", async ({ page }) => {
    await page.goto("/");
    const title = await page.title();
    expect(title.trim().length).toBeGreaterThan(0);
  });

  test("all major sections are present in the DOM", async ({ page }) => {
    await page.goto("/");
    for (const id of ["career", "agentic", "projects", "tech", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
  });
});

// ── Group 2: Navigation ───────────────────────────────────────────────────────

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("nav is visible on load", async ({ page }) => {
    await expect(page.locator("#main-nav")).toBeVisible();
  });

  test("nav contains all 6 links", async ({ page }) => {
    const labels = ["Home", "Career", "AI", "Projects", "Tech", "Contact"];
    for (const label of labels) {
      await expect(
        page.locator("#main-nav").getByText(label, { exact: true }).first()
      ).toBeAttached();
    }
  });

  test("each nav link has an href pointing to the correct section", async ({
    page,
  }) => {
    const links = [
      { label: "Home", href: "#home" },
      { label: "Career", href: "#career" },
      { label: "AI", href: "#agentic" },
      { label: "Projects", href: "#projects" },
      { label: "Tech", href: "#tech" },
      { label: "Contact", href: "#contact" },
    ];
    for (const { href } of links) {
      await expect(page.locator(`#main-nav a[href="${href}"]`)).toBeAttached();
    }
  });

  test("nav gains .scrolling class after scrolling down", async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 300));
    // Allow rAF + transition
    await page.waitForTimeout(200);
    const hasScrolling = await page.evaluate(() =>
      document.getElementById("main-nav")?.classList.contains("scrolling")
    );
    expect(hasScrolling).toBe(true);
  });
});

// ── Group 3: Career Section ───────────────────────────────────────────────────

test.describe("Career Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("career section renders at least 3 job entries", async ({ page }) => {
    // Each job card has a role h3 — count unique h3s inside #career
    const roles = page.locator("#career h3");
    await expect(roles).toHaveCount(
      (await roles.count()) >= 3 ? await roles.count() : 0
    );
    expect(await roles.count()).toBeGreaterThanOrEqual(3);
  });

  test("each job entry has a visible role title", async ({ page }) => {
    const roles = page.locator("#career h3");
    const count = await roles.count();
    expect(count).toBeGreaterThanOrEqual(3);
    for (let i = 0; i < count; i++) {
      const text = await roles.nth(i).textContent();
      expect(text?.trim().length).toBeGreaterThan(0);
    }
  });

  test("job entries contain bullet point lists (ul/li), not plain description strings", async ({
    page,
  }) => {
    // Each career card should contain a <ul> with at least one <li>
    const bulletLists = page.locator("#career ul");
    expect(await bulletLists.count()).toBeGreaterThanOrEqual(3);
    const firstListItems = page.locator("#career ul li");
    expect(await firstListItems.count()).toBeGreaterThan(0);
  });
});

// ── Group 4: Agentic Section ─────────────────────────────────────────────────

test.describe("Agentic Section", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("#agentic section exists and is present in DOM", async ({ page }) => {
    await expect(page.locator("#agentic")).toBeAttached();
  });

  test('agentic section heading contains "Agentic"', async ({ page }) => {
    const heading = page.locator("#agentic h2");
    await expect(heading).toContainText("Agentic");
  });

  test("tools pills are rendered with known tool names", async ({ page }) => {
    // "GitHub Copilot" is the first tool in agentic.json
    const pill = page
      .locator("#agentic")
      .getByText("GitHub Copilot", { exact: true });
    await expect(pill).toBeAttached();
  });

  test("Claude Code tool pill is rendered", async ({ page }) => {
    const pill = page
      .locator("#agentic")
      .getByText("Claude Code", { exact: true });
    await expect(pill).toBeAttached();
  });
});

// ── Group 5: Tech Skills ──────────────────────────────────────────────────────

test.describe("Tech Skills", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("#tech section renders skill cards", async ({ page }) => {
    const cards = page.locator("#tech .skill-card");
    expect(await cards.count()).toBeGreaterThan(0);
  });

  test('at least one skill category mentions "AI"', async ({ page }) => {
    // Category headings — either "AI Agents & Agentic Tools" or "AI Engineering"
    const aiCategory = page.locator("#tech").getByText(/AI/i).first();
    await expect(aiCategory).toBeAttached();
  });

  test("no skill cards contain a star/proficiency-level badge (regression guard)", async ({
    page,
  }) => {
    // Confirm we never regressed to showing star ratings on skill cards
    const stars = page
      .locator("#tech .skill-card")
      .getByText(/★|☆|⭐|\bLevel\b|\bproficiency\b/i);
    expect(await stars.count()).toBe(0);
  });
});

// ── Group 6: Responsive / Mobile ──────────────────────────────────────────────

test.describe("Responsive Layout", () => {
  test("at 375px viewport the desktop pill nav text is hidden, mobile bottom bar is present", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    // Desktop nav text spans have class "hidden md:inline-block" — not visible at 375px
    const desktopLabels = page.locator(
      "#main-nav span.hidden.md\\:inline-block"
    );
    // They should exist in DOM but not be visible (Tailwind hides them)
    expect(await desktopLabels.count()).toBeGreaterThan(0);
    await expect(desktopLabels.first()).not.toBeVisible();

    // Mobile bottom bar: nav is present and has bottom-0 positioning (it IS the nav)
    await expect(page.locator("#main-nav")).toBeAttached();
  });

  test("at 1280px viewport the desktop nav labels are visible", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    // At desktop width the "hidden md:inline-block" spans become visible
    const desktopLabels = page.locator(
      "#main-nav span.hidden.md\\:inline-block"
    );
    expect(await desktopLabels.count()).toBeGreaterThan(0);
    await expect(desktopLabels.first()).toBeVisible();
  });
});

// ── Group 7: No Console Errors on Load ───────────────────────────────────────

test.describe("No Console Errors", () => {
  test("page load produces no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") {
        errors.push(msg.text());
      }
    });

    await page.goto("/");
    // Allow any async initialisation to settle
    await page.waitForTimeout(500);

    expect(errors).toHaveLength(0);
  });
});
