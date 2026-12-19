import { test, expect } from "@playwright/test";

test.describe("Scoreboard integration tests", () => {
  const cols = ["home-col", "guest-col"];

  cols.forEach((col) => {
    test(`Score ${col} starts at zero`, async ({ page }) => {
      await page.goto("/");

      const { scoreEl } = await getScoreCol(page, col);

      await expect(scoreEl).toHaveText("0");
    });

    test(`Score ${col} increases by one on click`, async ({ page }) => {
      await page.goto("/");

      const { scoreEl, addOneBtn } = await getScoreCol(page, col);

      await addOneBtn.click();

      await expect(scoreEl).toHaveText("1");
    });
    test(`Score ${col} increases by two on click`, async ({ page }) => {
      await page.goto("/");

      const { scoreEl, addTwoBtn } = await getScoreCol(page, col);

      await addTwoBtn.click();

      await expect(scoreEl).toHaveText("2");
    });

    test(`Score ${col} increases by three on click`, async ({ page }) => {
      await page.goto("/");

      const { scoreEl, addThreeBtn } = await getScoreCol(page, col);

      await addThreeBtn.click();

      await expect(scoreEl).toHaveText("3");
    });
  });
});

async function getScoreCol(page, col) {
  const colEl = page.locator(`#${col}`);
  const scoreEl = colEl.locator("[data-score]");
  const addOneBtn = colEl.locator("[data-add-one]");
  const addTwoBtn = colEl.locator("[data-add-two]");
  const addThreeBtn = colEl.locator("[data-add-three]");

  return { colEl, scoreEl, addOneBtn, addTwoBtn, addThreeBtn };
}
