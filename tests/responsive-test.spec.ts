import { test, expect } from '@playwright/test';

/**
 * Tests de responsivité complète pour SnapFolioo
 * Vérifie que TOUT le site est responsive sur mobile/tablette/desktop
 */

const VIEWPORTS = {
  mobile: { width: 375, height: 667 }, // iPhone SE
  mobileSmall: { width: 320, height: 568 }, // iPhone 5
  tablet: { width: 768, height: 1024 }, // iPad
  tabletLandscape: { width: 1024, height: 768 }, // iPad Landscape
  desktop: { width: 1280, height: 720 }, // Desktop
  desktopLarge: { width: 1920, height: 1080 }, // Large Desktop
};

test.describe('Dashboard Responsivité', () => {
  test.beforeEach(async ({ page }) => {
    // Aller au dashboard (nécessite authentification)
    await page.goto('/');
  });

  test('Logo sidebar - taille correcte en mode collapsed (mobile)', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile);

    // Vérifier que le logo est visible et de bonne taille
    const logo = page.locator('img[alt="SnapFolioo"]').first();
    await expect(logo).toBeVisible();

    // Le logo doit être au moins 56px (w-14 h-14)
    const boundingBox = await logo.boundingBox();
    expect(boundingBox?.width).toBeGreaterThanOrEqual(56);
    expect(boundingBox?.height).toBeGreaterThanOrEqual(56);
  });

  test('Pas de blur sur mobile/tablette', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile);

    // Ouvrir le sidebar
    const menuButton = page.locator('button[aria-label*="menu"]').first();
    await menuButton.click();

    // Vérifier que l'overlay n'a PAS de backdrop-filter
    const overlay = page.locator('div.fixed.inset-0.bg-black\\/50');
    const overlayStyle = await overlay.evaluate((el) => {
      const computed = window.getComputedStyle(el);
      return {
        backdropFilter: computed.backdropFilter,
        WebkitBackdropFilter: computed.webkitBackdropFilter,
      };
    });

    expect(overlayStyle.backdropFilter).toBe('none');
    expect(overlayStyle.WebkitBackdropFilter).toBe('none');
  });

  test('Portfolio grid - responsive sur toutes les tailles', async ({ page }) => {
    // Mobile: 1 colonne
    await page.setViewportSize(VIEWPORTS.mobile);
    let gridCols = await page.locator('.grid').first().evaluate((el) =>
      window.getComputedStyle(el).gridTemplateColumns.split(' ').length
    );
    expect(gridCols).toBe(1);

    // Tablet: 2 colonnes
    await page.setViewportSize(VIEWPORTS.tablet);
    gridCols = await page.locator('.grid').first().evaluate((el) =>
      window.getComputedStyle(el).gridTemplateColumns.split(' ').length
    );
    expect(gridCols).toBeGreaterThanOrEqual(2);

    // Desktop: 3-4 colonnes
    await page.setViewportSize(VIEWPORTS.desktop);
    gridCols = await page.locator('.grid').first().evaluate((el) =>
      window.getComputedStyle(el).gridTemplateColumns.split(' ').length
    );
    expect(gridCols).toBeGreaterThanOrEqual(3);
  });

  test('Boutons touch-friendly sur mobile (minimum 44px)', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile);

    // Vérifier tous les boutons principaux
    const buttons = page.locator('button');
    const count = await buttons.count();

    for (let i = 0; i < count; i++) {
      const button = buttons.nth(i);
      if (await button.isVisible()) {
        const box = await button.boundingBox();
        if (box) {
          expect(box.height).toBeGreaterThanOrEqual(44);
        }
      }
    }
  });

  test('Filtres et tri - stack verticalement sur mobile', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile);

    // Vérifier que les filtres sont empilés verticalement
    const filterContainer = page.locator('div:has(select)').first();
    const flexDirection = await filterContainer.evaluate((el) =>
      window.getComputedStyle(el).flexDirection
    );

    expect(flexDirection).toBe('column');
  });
});

test.describe('EditorStudio Responsivité', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Créer ou ouvrir un portfolio pour accéder à l'éditeur
    // (nécessite adaptation selon votre flow)
  });

  test('iPhone 8 preview - proportions correctes', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile);

    // Vérifier que le preview iPhone a les bonnes proportions
    const preview = page.locator('[data-testid="iphone-preview"]');
    if (await preview.isVisible()) {
      const box = await preview.boundingBox();
      if (box) {
        const ratio = box.height / box.width;
        expect(ratio).toBeCloseTo(1.78, 1); // Ratio 9:16
      }
    }
  });

  test('Éléments accessibles en bas de page sur mobile', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile);

    // Vérifier que tous les éléments sont dans le viewport après scroll
    const footer = page.locator('footer, [data-testid="editor-footer"]');
    if (await footer.isVisible()) {
      await footer.scrollIntoViewIfNeeded();
      expect(await footer.isInViewport()).toBeTruthy();
    }
  });

  test('Inputs ne déclenchent pas de zoom sur mobile', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile);

    // Vérifier que tous les inputs ont font-size >= 16px
    const inputs = page.locator('input, textarea, select');
    const count = await inputs.count();

    for (let i = 0; i < count; i++) {
      const input = inputs.nth(i);
      if (await input.isVisible()) {
        const fontSize = await input.evaluate((el) =>
          parseFloat(window.getComputedStyle(el).fontSize)
        );
        expect(fontSize).toBeGreaterThanOrEqual(16);
      }
    }
  });
});

test.describe('Settings Responsivité', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Ouvrir les paramètres
    const settingsButton = page.locator('button[aria-label="Paramètres"]');
    await settingsButton.click();
  });

  test('Contrôles touch-friendly sur mobile', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile);

    // Vérifier le toggle dark/light
    const toggle = page.locator('button:has-text("Clair"), button:has-text("Sombre")').first();
    const box = await toggle.boundingBox();

    expect(box?.height).toBeGreaterThanOrEqual(44);
  });

  test('Boutons de langue - taille correcte', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile);

    const langButtons = page.locator('button:has-text("Français"), button:has-text("English")');
    const count = await langButtons.count();

    for (let i = 0; i < count; i++) {
      const button = langButtons.nth(i);
      const box = await button.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(72); // min-h-[72px]
    }
  });

  test('Modal responsive - bottom sheet sur mobile', async ({ page }) => {
    await page.setViewportSize(VIEWPORTS.mobile);

    // Ouvrir une modal (ex: Conditions d'utilisation)
    const termsButton = page.locator('button:has-text("Conditions")');
    if (await termsButton.isVisible()) {
      await termsButton.click();

      // Vérifier que la modal est en bottom sheet (items-end)
      const modal = page.locator('[role="dialog"]');
      const alignItems = await modal.evaluate((el) =>
        window.getComputedStyle(el.parentElement!).alignItems
      );

      expect(alignItems).toBe('flex-end');
    }
  });
});

test.describe('Performance et Accessibilité', () => {
  test('Pas de layout shift au chargement', async ({ page }) => {
    await page.goto('/');

    // Mesurer le CLS (Cumulative Layout Shift)
    const cls = await page.evaluate(() => {
      return new Promise((resolve) => {
        let clsValue = 0;
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            const layoutShiftEntry = entry as PerformanceEntry & { hadRecentInput: boolean; value: number };
            if (!layoutShiftEntry.hadRecentInput) {
              clsValue += layoutShiftEntry.value;
            }
          }
        });
        observer.observe({ type: 'layout-shift', buffered: true });

        setTimeout(() => {
          resolve(clsValue);
        }, 3000);
      });
    });

    expect(cls).toBeLessThan(0.1); // Bon score CLS
  });

  test('Respecte prefers-reduced-motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    // Vérifier que les animations sont réduites
    const animations = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      let hasLongAnimations = false;

      elements.forEach((el) => {
        const duration = parseFloat(window.getComputedStyle(el).animationDuration);
        if (duration > 0.2) { // Plus de 200ms
          hasLongAnimations = true;
        }
      });

      return hasLongAnimations;
    });

    expect(animations).toBeFalsy();
  });

  test('Tous les boutons ont aria-label', async ({ page }) => {
    await page.goto('/');

    const buttonsWithoutLabel = await page.locator('button:not([aria-label]):not(:has(span)):not(:has(svg + span))').count();
    expect(buttonsWithoutLabel).toBe(0);
  });
});

test.describe('Tests Cross-Browser', () => {
  test('Fonctionne sur Safari iOS', async ({ page, browserName }) => {
    test.skip(browserName !== 'webkit', 'Test Safari uniquement');

    await page.setViewportSize(VIEWPORTS.mobile);
    await page.goto('/');

    // Vérifier que le site se charge correctement
    await expect(page.locator('h1')).toBeVisible();
  });

  test('Fonctionne sur Chrome Android', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Test Chrome uniquement');

    await page.setViewportSize(VIEWPORTS.mobile);
    await page.goto('/');

    await expect(page.locator('h1')).toBeVisible();
  });
});
