import { expect, type Page, test } from '@playwright/test';

/** Looks at the middle of the screen, where the camera sees the sphere. */
async function sphereColor(page: Page) {
	const screenshot = (await page.screenshot()).toString('base64');
	const [r, g, b] = await page.evaluate(async (url) => {
		const image = await createImageBitmap(await (await fetch(url)).blob());
		const context = new OffscreenCanvas(1, 1).getContext('2d');
		context?.drawImage(image, -image.width * 0.5, -image.height * 0.45);
		return Array.from(context?.getImageData(0, 0, 1, 1).data ?? []);
	}, `data:image/png;base64,${screenshot}`);

	// The background is bluish, and an empty canvas is black or transparent
	if (r > 50 && r < 200 && r === g && g === b) return 'gray';
	return `rgb(${r}, ${g}, ${b})`;
}

test('shows the 3D scene', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', (error) => errors.push(error.message));
	page.on('console', (message) => {
		if (message.type() === 'error') errors.push(message.text());
	});

	await page.goto('/');
	await expect.poll(() => sphereColor(page)).toBe('gray');

	expect(errors).toEqual([]);
});
