import type { Browser, BrowserContext, Page } from "playwright";
import { chromium } from "playwright";

export class BrowserController {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private page: Page | null = null;

  async start() {
    if (this.browser) return;

    this.browser = await chromium.launch({
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    this.context = await this.browser.newContext({
      viewport: {
        width: 1280,
        height: 720,
      },
    });

    this.page = await this.context.newPage();
  }

  async stop() {
    await this.browser?.close();

    this.browser = null;
    this.context = null;
    this.page = null;
  }

  async navigate(url: string) {
    if (!this.page) throw new Error("Browser not started");

    await this.page.goto(url);
  }

  async click(x: number, y: number) {
    if (!this.page) throw new Error("Browser not started");

    await this.page.mouse.click(x, y);
  }

  async screenshot(): Promise<Buffer> {
    if (!this.page) throw new Error("Browser not started");

    return await this.page.screenshot({
      type: "png",
    });
  }

  async runTest() {
    if (!this.page) throw new Error("Browser not started");

    await this.page.goto("https://usaco.guide/bronze/time-comp?lang=cpp");

    return {
      success: true,
      message: "Test completed",
    };
  }

  getPage(): Page {
    if (!this.page) throw new Error("Browser not started");

    return this.page;
  }
}

export const browser = new BrowserController();
