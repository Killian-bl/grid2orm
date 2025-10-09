import { test, expect } from "@playwright/test";

//test pour AG Grid

test("AG Grid s'affiche correctement sur /users", async ({ page }) => {

    await page.goto("http://localhost:5173/users");


    const grid = page.locator(".ag-root");
    await expect(grid).toBeVisible();


    const rows = page.locator(".ag-center-cols-container .ag-row");
    await expect(await rows.count()).toBeGreaterThan(0);
});
