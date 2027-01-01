import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.describe("Agentic Hardware Lab E2E & Accessibility", () => {
  test("renders all core modules and passes Axe-Core WCAG AA/AAA audit", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        name: /Agentic Hardware Lab: Zero-GUI Mechanical CAD/i,
      }),
    ).toBeVisible();

    // Wait for lazy-loaded sections to settle before running full-page accessibility audit
    await expect(
      page.getByRole("heading", { name: /Live Parametric Code-CAD Studio/i }),
    ).toBeVisible();

    // Verify Axe-Core accessibility audit has 0 violations
    const axeResults = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test("opens architecture node drawer, controls timeline scrubber/phases, and simulates closed-loop failure & recovery", async ({
    page,
  }) => {
    await page.goto("/");

    // Open Stage 2 centered modal via SVG node card
    await page.getByRole("button", { name: /STAGE 02 Code-CAD MCP/i }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    const box = await dialog.boundingBox();
    const viewport = page.viewportSize();
    expect(box).not.toBeNull();
    expect(viewport).not.toBeNull();
    if (box && viewport) {
      const dialogCenterX = box.x + box.width / 2;
      expect(Math.abs(dialogCenterX - viewport.width / 2)).toBeLessThan(20);
      expect(box.x).toBeGreaterThan(20);
      expect(box.x + box.width).toBeLessThan(viewport.width - 20);
    }
    await expect(page.getByText(/build123d-mcp@latest/i).first()).toBeVisible();
    await page.getByRole("button", { name: /Close/i }).click();
    await expect(dialog).toBeHidden();

    // Jump directly to Gate 3 Collision and Auto-Patch Loop via phase pills
    await page.getByRole("button", { name: /03 · Gate 3 Collision/i }).click();
    await expect(
      page.getByText(/Gear Teeth Interference Detected \(-0\.42mm\)/i).first(),
    ).toBeVisible();

    await page.getByRole("button", { name: /↺ Auto-Patch Loop/i }).click();
    await expect(page.getByText(/Δ patch: root_clearance \+0\.25mm/i)).toBeVisible();

    // Inspect Stage 04 in the bottom Stage Inspector and open its drawer
    await page.getByRole("button", { name: "04", exact: true }).click();
    await page.getByRole("button", { name: /Inspect MCP & CLI Setup \(Stage 04\)/i }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByRole("button", { name: /Close/i }).click();

    // Select 2x speed and run full 60fps Simulate Agent Loop
    await page.getByRole("button", { name: "2x", exact: true }).click();
    await page.getByRole("button", { name: /Simulate Agent Loop/i }).click();
    await expect(
      page.getByText(/Gear Teeth Interference Detected \(-0\.42mm\)/i).first(),
    ).toBeVisible({
      timeout: 4000,
    });
    await expect(page.getByText(/ALL GATES PASS/i)).toBeVisible({ timeout: 8000 });
  });

  test("switches Physics/FEA modes and Technology Deep-Dive tabs", async ({ page }) => {
    await page.goto("/");

    await page.getByRole("tab", { name: /Mode B: Structural Stress FEA/i }).click();
    await expect(page.getByText(/CalculiX \(ccx\) von Mises Stress Heatmap/i)).toBeVisible();
    await expect(page.getByText(/PA12-CF/i).first()).toBeVisible();

    await page.getByRole("tab", { name: /3\. Kinematics & Robotics Physics/i }).click();
    await expect(page.getByText(/MuJoCo \/ Genesis/i).first()).toBeVisible();
  });

  test("switches CAD orthographic views and navigates to 3D Examples page", async ({ page }) => {
    await page.goto("/");

    // Switch CAD 3D view modes
    await page.getByRole("button", { name: "Top", exact: true }).click();
    await expect(page.getByRole("button", { name: "Top", exact: true })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await page.getByRole("button", { name: "Front", exact: true }).click();
    await expect(page.getByRole("button", { name: "Front", exact: true })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    // Navigate to 3D Examples page
    await page
      .getByRole("button", { name: /3D Examples/i })
      .first()
      .click();
    await expect(
      page.getByRole("heading", { name: /Everyday Parametric 3D Printing Gallery/i }),
    ).toBeVisible();

    // Switch through all 3 general examples
    await page.getByRole("tab", { name: /2\. Print-in-Place Articulated Hinge/i }).click();
    await expect(page.getByText(/Articulation Angle/i)).toBeVisible();

    await page.getByRole("tab", { name: /3\. Modular Desk Cable Organizer/i }).click();
    await expect(page.getByText(/Slot Count/i)).toBeVisible();

    // Verify AI Prompt <-> Python Code toggle and run Axe audit on Examples page
    await page.getByRole("tab", { name: /Python Code/i }).click();
    await expect(page.getByText(/examples\/organizer\.py/i)).toBeVisible();
    await page.getByRole("tab", { name: /AI Prompt/i }).click();
    const examplesAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(examplesAxe.violations).toEqual([]);
  });

  test("mobile 390x844 beginner journey has zero horizontal overflow, full PT-BR localization, and passes Axe audit", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /Design & 3D Print Anything with AI/i }),
    ).toBeVisible();

    const checkNoOverflow = async () => {
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    };

    await checkNoOverflow();

    // Switch device setup guides
    await page.getByRole("tab", { name: /Windows PC/i }).click();
    await expect(page.getByText(/Windows PowerShell Setup/i)).toBeVisible();
    await page.getByRole("tab", { name: /^Mac$/i }).click();
    await expect(page.getByText(/macOS Terminal Setup/i)).toBeVisible();
    await page.getByRole("tab", { name: /Phone \/ Tablet/i }).click();
    await checkNoOverflow();

    // Switch starter prompts
    await page.getByRole("tab", { name: /Phone Stand/i }).click();
    await expect(page.getByText(/phone_stand\.stl/i)).toBeVisible();
    await checkNoOverflow();

    // Switch to PT-BR and verify full localization on mobile
    await page.getByRole("button", { name: "PT-BR" }).click();
    await expect(page.getByRole("heading", { name: /Crie e Imprima em 3D com IA/i })).toBeVisible();
    await checkNoOverflow();

    const mobileAxe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(mobileAxe.violations).toEqual([]);

    // Navigate to 3D Examples in PT-BR on mobile
    await page.getByRole("button", { name: /Testar Modelos 3D Prontos Agora/i }).click();
    await expect(
      page.getByRole("heading", { name: /Galeria Paramétrica de Impressão 3D/i }),
    ).toBeVisible();
    await checkNoOverflow();
  });

  test("preserves Step 1 Agent Prompt line ordering after switching away and back", async ({
    page,
  }) => {
    await page.goto("/");

    const readRows = () =>
      page.locator("#curriculum pre code > div").evaluateAll((els) =>
        els.map((el) => ({
          text: el.textContent ?? "",
          y: el.getBoundingClientRect().y,
        })),
      );

    await page.getByRole("tab", { name: /Agent Prompt/i }).click();
    const initialRows = await readRows();
    expect(initialRows).toHaveLength(6);
    expect(initialRows[0].text).toContain("You are an autonomous mechanical CAD engineer.");
    for (let i = 1; i < initialRows.length; i++) {
      expect(initialRows[i].y).toBeGreaterThan(initialRows[i - 1].y);
    }

    await page.getByRole("tab", { name: /STEP 02/i }).click();
    const step2Rows = await readRows();
    expect(step2Rows).toHaveLength(3);

    await page.getByRole("tab", { name: /STEP 01/i }).click();
    const returnedRows = await readRows();
    expect(returnedRows).toHaveLength(6);
    expect(returnedRows[0].text).toContain("You are an autonomous mechanical CAD engineer.");
    expect(returnedRows[5].text).toContain(
      "3. Export .step (for CNC) via export_step(), .stl via export_stl(), and .3mf via Mesher.",
    );
    for (let i = 1; i < returnedRows.length; i++) {
      expect(returnedRows[i].y).toBeGreaterThan(returnedRows[i - 1].y);
    }
  });
});
