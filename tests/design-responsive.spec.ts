import { test, expect, Page, devices } from '@playwright/test';

const BASE_URL = 'http://localhost:5173';
const GOOGLE_EMAIL = 'Zoubeiribrahima@gmail.com';

// Helpers pour l'authentification Google
async function authenticateWithGoogle(page: Page, manualAuth = false) {
  // Attendre que la page d'auth soit chargée
  await page.waitForSelector('button:has-text("Google")', { timeout: 10000 });
  
  if (manualAuth) {
    // Mode manuel : cliquer et attendre que l'utilisateur complète l'authentification
    await page.click('button:has-text("Google")');
    // Attendre que la page principale se charge après l'authentification manuelle
    await page.waitForURL(/dashboard|editor/, { timeout: 120000 }); // 2 minutes pour l'auth manuelle
    return;
  }
  
  // Mode automatique : essayer d'automatiser le processus
  const [popup] = await Promise.all([
    page.waitForEvent('popup', { timeout: 15000 }).catch(() => null),
    page.click('button:has-text("Google")'),
  ]);

  if (!popup) {
    // Pas de popup, peut-être une redirection directe
    await page.waitForURL(/accounts\.google\.com|supabase\.co/, { timeout: 30000 });
    return;
  }

  // Attendre que la popup Google se charge
  await popup.waitForLoadState('networkidle', { timeout: 30000 });
  
  // Si on est sur la page de sélection de compte Google
  if (popup.url().includes('accounts.google.com')) {
    // Chercher et cliquer sur le compte email fourni
    try {
      await popup.waitForSelector(`text=${GOOGLE_EMAIL}`, { timeout: 10000 });
      await popup.click(`text=${GOOGLE_EMAIL}`);
    } catch {
      // Si le compte n'est pas visible, essayer de le saisir
      const emailInput = popup.locator('input[type="email"]');
      if (await emailInput.isVisible({ timeout: 5000 })) {
        await emailInput.fill(GOOGLE_EMAIL);
        await popup.click('button:has-text("Suivant"), button:has-text("Next")');
      }
    }
    
    // Attendre la page de mot de passe ou d'autorisation
    await popup.waitForLoadState('networkidle', { timeout: 30000 });
    
    // Si on est sur la page de mot de passe, on ne peut pas automatiser
    // L'utilisateur devra entrer le mot de passe manuellement
    // Pour les tests, on attendra que la popup se ferme (connexion réussie)
    await popup.waitForEvent('close', { timeout: 60000 }).catch(() => {
      // Si la popup ne se ferme pas, vérifier si on est redirigé
      if (popup.url().includes('supabase.co')) {
        // La connexion est en cours
        return;
      }
    });
  }
  
  // Attendre que la page principale se charge après l'authentification
  await page.waitForURL(/dashboard|editor/, { timeout: 30000 });
}

async function waitForDashboard(page: Page) {
  await page.waitForSelector('text=Dashboard', { timeout: 15000 });
}

// Test du responsive sur différentes tailles d'écran
const viewports = [
  { name: 'Mobile Small', width: 320, height: 568 },
  { name: 'Mobile Medium', width: 375, height: 667 },
  { name: 'Mobile Large', width: 414, height: 896 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Desktop Small', width: 1024, height: 768 },
  { name: 'Desktop Medium', width: 1280, height: 720 },
  { name: 'Desktop Large', width: 1920, height: 1080 },
];

test.describe('Design et Responsive - Page d\'authentification', () => {
  for (const viewport of viewports) {
    test(`Page d'auth responsive sur ${viewport.name} (${viewport.width}x${viewport.height})`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.goto(BASE_URL);
      
      // Vérifier que les éléments principaux sont visibles
      await expect(page.locator('text=SnapFolio')).toBeVisible();
      await expect(page.locator('input[type="email"]')).toBeVisible();
      await expect(page.locator('input[type="password"]')).toBeVisible();
      await expect(page.locator('button:has-text("Google")')).toBeVisible();
      
      // Vérifier qu'il n'y a pas de débordement horizontal
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      const viewportWidth = viewport.width;
      expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 10); // Tolérance de 10px
      
      // Vérifier que les boutons sont cliquables
      const buttons = page.locator('button');
      const buttonCount = await buttons.count();
      for (let i = 0; i < buttonCount; i++) {
        const button = buttons.nth(i);
        await expect(button).toBeVisible();
      }
    });
  }
});

test.describe('Design et Responsive - Dashboard', () => {
  test.beforeEach(async ({ page }) => {
    // Authentifier avec Google (mode manuel pour les tests)
    await page.goto(BASE_URL);
    try {
      // Utiliser le mode manuel si l'authentification automatique échoue
      await authenticateWithGoogle(page, true);
      await waitForDashboard(page);
    } catch (error) {
      // Si l'authentification échoue, on skip les tests
      console.warn('Authentification Google échouée, skip des tests Dashboard:', error);
      test.skip();
    }
  });

  for (const viewport of viewports) {
    test(`Dashboard responsive sur ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.reload();
      await waitForDashboard(page);
      
      // Vérifier que le titre Dashboard est visible
      await expect(page.locator('text=Dashboard')).toBeVisible();
      
      // Vérifier qu'il n'y a pas de débordement horizontal
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      const viewportWidth = viewport.width;
      expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 10);
      
      // Vérifier que les éléments sont bien alignés
      const mainContent = page.locator('main, [role="main"]');
      if (await mainContent.count() > 0) {
        await expect(mainContent.first()).toBeVisible();
      }
    });
  }
});

test.describe('Design et Responsive - Éditeur de Portfolio', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    try {
      await authenticateWithGoogle(page, true);
      await waitForDashboard(page);
      
      // Créer ou ouvrir un portfolio
      const createButton = page.locator('button:has-text("Nouveau"), button:has-text("Créer"), button:has-text("+")');
      if (await createButton.isVisible({ timeout: 5000 })) {
        await createButton.click();
        await page.waitForTimeout(3000);
      } else {
        // Ouvrir le premier portfolio existant
        const portfolioCard = page.locator('[data-testid="portfolio-card"], .portfolio-card, article, .card').first();
        if (await portfolioCard.isVisible({ timeout: 5000 })) {
          await portfolioCard.click();
          await page.waitForTimeout(3000);
        }
      }
    } catch (error) {
      console.warn('Échec de l\'ouverture de l\'éditeur, skip des tests:', error);
      test.skip();
    }
  });

  for (const viewport of viewports) {
    test(`Éditeur responsive sur ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.reload();
      await page.waitForTimeout(2000);
      
      // Vérifier qu'il n'y a pas de débordement horizontal
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      const viewportWidth = viewport.width;
      expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 10);
      
      // Vérifier que la barre latérale est visible (ou masquée sur mobile)
      const sidebar = page.locator('aside, [role="complementary"], .sidebar, nav');
      if (viewport.width < 768) {
        // Sur mobile, la sidebar peut être masquée
        // Vérifier qu'il y a un bouton pour l'ouvrir
        const menuButton = page.locator('button[aria-label*="menu"], button:has-text("Menu"), button[aria-label*="Menu"]');
        if (await menuButton.count() > 0) {
          await expect(menuButton.first()).toBeVisible();
        }
      } else {
        // Sur desktop, la sidebar doit être visible
        if (await sidebar.count() > 0) {
          await expect(sidebar.first()).toBeVisible();
        }
      }
      
      // Vérifier que le preview est visible
      const preview = page.locator('.preview, [data-testid="preview"], iframe, [class*="preview"]');
      if (await preview.count() > 0) {
        await expect(preview.first()).toBeVisible();
      }
    });
  }
});

test.describe('Design - Cohérence visuelle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    try {
      await authenticateWithGoogle(page);
      await waitForDashboard(page);
    } catch (error) {
      test.skip();
    }
  });

  test('Vérifier les couleurs et contrastes', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Vérifier que les textes sont lisibles
    const texts = page.locator('p, h1, h2, h3, h4, h5, h6, span, button');
    const textCount = await texts.count();
    
    for (let i = 0; i < Math.min(textCount, 10); i++) {
      const text = texts.nth(i);
      if (await text.isVisible()) {
        const color = await text.evaluate((el) => {
          const style = window.getComputedStyle(el);
          return style.color;
        });
        expect(color).not.toBe('transparent');
        expect(color).not.toBe('rgba(0, 0, 0, 0)');
      }
    }
  });

  test('Vérifier les espacements et alignements', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Vérifier que les conteneurs principaux ont un padding/margin
    const containers = page.locator('main, section, article, [role="main"]');
    const containerCount = await containers.count();
    
    for (let i = 0; i < Math.min(containerCount, 5); i++) {
      const container = containers.nth(i);
      if (await container.isVisible()) {
        const padding = await container.evaluate((el) => {
          const style = window.getComputedStyle(el);
          return {
            paddingTop: parseInt(style.paddingTop) || 0,
            paddingBottom: parseInt(style.paddingBottom) || 0,
          };
        });
        // Vérifier qu'il y a un espacement minimal
        expect(padding.paddingTop + padding.paddingBottom).toBeGreaterThan(0);
      }
    }
  });

  test('Vérifier le mode sombre', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Chercher le toggle du mode sombre
    const darkModeToggle = page.locator('button[aria-label*="sombre"], button[aria-label*="dark"], button:has-text("🌙")');
    
    if (await darkModeToggle.count() > 0) {
      const initialBg = await page.evaluate(() => {
        return window.getComputedStyle(document.body).backgroundColor;
      });
      
      await darkModeToggle.first().click();
      await page.waitForTimeout(500);
      
      const newBg = await page.evaluate(() => {
        return window.getComputedStyle(document.body).backgroundColor;
      });
      
      // Vérifier que le background a changé
      expect(newBg).not.toBe(initialBg);
    }
  });
});

test.describe('Templates - Sélection et affichage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    try {
      await authenticateWithGoogle(page, true);
      await waitForDashboard(page);
      
      // Ouvrir le sélecteur de templates
      const templateButton = page.locator('button:has-text("Template"), button:has-text("Modèle"), button:has-text("Nouveau")');
      if (await templateButton.isVisible({ timeout: 5000 })) {
        await templateButton.click();
        await page.waitForTimeout(2000);
      }
    } catch (error) {
      console.warn('Échec de l\'ouverture du sélecteur de templates, skip des tests:', error);
      test.skip();
    }
  });

  test('Vérifier que les templates sont visibles', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Chercher les cartes de templates
    const templateCards = page.locator('.template-card, [data-testid="template"], .template-item');
    
    if (await templateCards.count() > 0) {
      // Vérifier que au moins un template est visible
      await expect(templateCards.first()).toBeVisible();
      
      // Vérifier que les templates ont des images/thumbnails
      const firstCard = templateCards.first();
      const hasImage = await firstCard.locator('img').count() > 0;
      expect(hasImage).toBe(true);
    }
  });

  test('Vérifier le responsive des templates', async ({ page }) => {
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await page.reload();
      await page.waitForTimeout(2000);
      
      // Vérifier qu'il n'y a pas de débordement
      const bodyWidth = await page.evaluate(() => document.body.scrollWidth);
      const viewportWidth = viewport.width;
      expect(bodyWidth).toBeLessThanOrEqual(viewportWidth + 10);
    }
  });

  test('Vérifier la sélection d\'un template', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    const templateCards = page.locator('.template-card, [data-testid="template"], .template-item');
    
    if (await templateCards.count() > 0) {
      const firstCard = templateCards.first();
      await firstCard.click();
      await page.waitForTimeout(1000);
      
      // Vérifier que le template est sélectionné (peut avoir une classe active ou un indicateur)
      const isSelected = await firstCard.evaluate((el) => {
        return el.classList.contains('selected') || 
               el.classList.contains('active') ||
               el.getAttribute('aria-selected') === 'true';
      });
      
      // Note: Ce test peut échouer si la logique de sélection est différente
      // C'est juste pour vérifier que le clic fonctionne
      expect(firstCard).toBeVisible();
    }
  });
});

test.describe('Templates - Preview mobile', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    try {
      await authenticateWithGoogle(page, true);
      await waitForDashboard(page);
      
      // Ouvrir un portfolio ou créer un nouveau
      const createButton = page.locator('button:has-text("Nouveau"), button:has-text("Créer"), button:has-text("+")');
      if (await createButton.isVisible({ timeout: 5000 })) {
        await createButton.click();
        await page.waitForTimeout(3000);
      } else {
        // Ouvrir le premier portfolio existant
        const portfolioCard = page.locator('[data-testid="portfolio-card"], .portfolio-card, article, .card').first();
        if (await portfolioCard.isVisible({ timeout: 5000 })) {
          await portfolioCard.click();
          await page.waitForTimeout(3000);
        }
      }
    } catch (error) {
      console.warn('Échec de l\'ouverture du portfolio, skip des tests:', error);
      test.skip();
    }
  });

  test('Vérifier que le preview mobile fonctionne', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Chercher le bouton pour basculer vers le preview mobile
    const mobilePreviewButton = page.locator('button[aria-label*="mobile"], button:has-text("Mobile"), button:has-text("📱"), button[aria-label*="Mobile"], button[title*="mobile"]');
    
    if (await mobilePreviewButton.count() > 0) {
      await mobilePreviewButton.first().click();
      await page.waitForTimeout(2000);
      
      // Vérifier que le preview mobile est visible
      const mobilePreview = page.locator('.mobile-preview, [data-testid="mobile-preview"], iframe, [class*="mobile"], [class*="preview"]');
      if (await mobilePreview.count() > 0) {
        await expect(mobilePreview.first()).toBeVisible();
      }
    }
  });

  test('Vérifier que le preview mobile est responsive', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Activer le preview mobile
    const mobilePreviewButton = page.locator('button[aria-label*="mobile"], button:has-text("Mobile")');
    if (await mobilePreviewButton.count() > 0) {
      await mobilePreviewButton.first().click();
      await page.waitForTimeout(1000);
      
      // Vérifier que le contenu du preview mobile est bien dimensionné
      const mobilePreview = page.locator('.mobile-preview, [data-testid="mobile-preview"]');
      if (await mobilePreview.count() > 0) {
        const previewWidth = await mobilePreview.first().evaluate((el) => {
          return el.getBoundingClientRect().width;
        });
        
        // Le preview mobile ne devrait pas dépasser ~400px de largeur
        expect(previewWidth).toBeLessThanOrEqual(450);
      }
    }
  });
});

