import { expect, test } from "@playwright/test";
import { learningPaths } from "../../../src/content/learning-paths";
import { authoredLearningPaths } from "../../../src/content/learning-modules";

test.describe("All 45 Learning Academy paths coverage", () => {
  test("catalogue shows all 45 paths available with 0 planned", async ({
    page,
  }) => {
    expect(authoredLearningPaths.length).toBe(45);
    expect(authoredLearningPaths.length).toBe(learningPaths.length);

    await page.goto("/learn");
    await expect(
      page.getByRole("heading", { level: 1, name: /Build technical capability/i })
    ).toBeVisible();
    await expect(page.getByText(/Coming soon/i)).toHaveCount(0);
  });

  test("all 45 path overview routes and all 569 lesson routes return HTTP 200", async ({
    request,
  }) => {
    for (const path of authoredLearningPaths) {
      const overviewRes = await request.get(`/learn/${path.slug}`);
      expect(
        overviewRes.status(),
        `Overview /learn/${path.slug} should return 200`
      ).toBe(200);

      for (const lesson of path.lessons) {
        const lessonRes = await request.get(
          `/learn/${path.slug}/${lesson.slug}`
        );
        expect(
          lessonRes.status(),
          `Lesson /learn/${path.slug}/${lesson.slug} should return 200`
        ).toBe(200);
      }
    }
  });

  test("representative path from each of the 10 domains renders overview, first lesson, and next navigation", async ({
    page,
  }) => {
    const representativeSlugs = [
      "your-first-ctf",
      "inspect-a-linux-host",
      "bytes-and-bits-in-python",
      "service-discovery",
      "web-input",
      "crypto-ctf-foundations",
      "evidence-handling",
      "native-code-basics",
      "stack-overflow-basics",
      "basic-malware-analysis",
    ];

    for (const slug of representativeSlugs) {
      const path = authoredLearningPaths.find((p) => p.slug === slug);
      expect(path, `Missing path ${slug}`).toBeDefined();
      if (!path) continue;

      await page.goto(`/learn/${path.slug}`);
      await expect(
        page.getByRole("heading", { level: 1, name: path.title })
      ).toBeVisible();

      const firstLesson = path.lessons[0];
      expect(firstLesson).toBeDefined();
      if (!firstLesson) continue;
      await page.goto(`/learn/${path.slug}/${firstLesson.slug}`);
      await expect(
        page.getByRole("heading", { level: 1, name: firstLesson.title })
      ).toBeVisible();
      await expect(
        page.getByRole("link", { name: /Next lesson/i })
      ).toBeVisible();
    }
  });
});
