import { chromium } from "playwright";

export async function scrapeWebsite(url: string): Promise<string> {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto(url, {
    waitUntil: "domcontentloaded",
    timeout: 30_000
  });

  const text = await page.evaluate(() => {
    return document.body.innerText.slice(0, 8000);
  });

  await browser.close();
  return text;
}
