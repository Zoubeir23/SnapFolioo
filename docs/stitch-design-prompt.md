# SnapFolioo — Stitch Design Prompts

> **Comment utiliser ce fichier :**
> Dans Google Stitch, crée une page à la fois. Copie le prompt de la page concernée.
> Ne colle JAMAIS tout le fichier d'un coup — Stitch fonctionne mieux page par page.

---

## IDENTITÉ VISUELLE — À lire avant tout

**Produit :** SnapFolioo — outil SaaS pour créer des portfolios, CVs et bannières LinkedIn.
**Audience :** jeunes professionnels, freelances, chercheurs d'emploi.
**Style :** premium, épuré, confiant. Comme Linear.app ou Vercel.com mais pour les créatifs.

**Palette STRICTE — bleu, blanc, noir uniquement :**
- Bleu principal : `#2563eb`
- Bleu foncé : `#1d4ed8`
- Bleu clair accent : `#3b82f6`
- Bleu glacé : `#93c5fd`
- Fond dark : `#030a18`
- Fond light : `#f0f7ff`
- Texte dark : `#0c1a3a`
- Blanc : `#ffffff`

**INTERDIT :** violet, purple, orange, emerald, teal, rose. Seulement bleu + blanc + noir.

**Fonts :** Syne (titres) + DM Sans (corps). Pas d'Inter, pas de Roboto.

---

## PAGE 1 — Landing Page (mode sombre)

```
Design a dark premium SaaS landing page for "SnapFolioo", a tool to create portfolios, resumes and LinkedIn banners.

Style: dark navy background (#030a18), clean and premium like Vercel.com or Linear.app. Blue and white only — no purple, no violet, no orange.

Layout top to bottom:

HEADER (minimal, fixed):
- Left: small document icon + "SnapFolioo" in bold
- Right: language toggle (FR/EN), dark/light mode icon, "Connexion" text link, "Commencer" blue button
- No navigation links

HERO SECTION (full viewport height, centered):
- Background: very dark navy with a subtle blue radial glow behind the headline
- Small pill badge at top: "Portfolio · CV · Bannière LinkedIn" — blue tinted, rounded
- Large headline (2 lines): "Ta présence pro" (white) then "en quelques clics." (blue gradient)
- Subtitle below: one short sentence, muted white text
- Two buttons: "Créer gratuitement" (filled blue) and "Voir les fonctionnalités" (outline)
- Below buttons: 4 small trust items in a row with tiny blue icons (Gratuit / Sans carte bancaire / +15 Templates / Export PDF)

FEATURES SECTION:
- Section label: small uppercase "FONCTIONNALITÉS" in blue
- H2: "Tout ce dont tu as besoin" in white
- 3 cards side by side, dark background with subtle blue border:
  Card 1 — Portfolio: briefcase icon in blue square, title, description, 3 bullet points
  Card 2 — CV: document icon in lighter blue square, title, description, 3 bullet points  
  Card 3 — Bannière LinkedIn: image icon in darker blue square, title, description, 3 bullet points

HOW IT WORKS SECTION:
- 3 steps in a row with number badges (01, 02, 03)
- Connected by a subtle dotted line
- Steps: "Inscris-toi" → "Personnalise" → "Publie & Partage"

FINAL CTA:
- Single centered card with blue border glow
- Logo icon, headline, subtitle, big blue button

FOOTER:
- Logo left, links center, legal links right
- Thin blue gradient divider above

Typography: Syne for headings, DM Sans for body text.
```

---

## PAGE 2 — Landing Page (mode clair)

```
Design a light mode variant of the SnapFolioo landing page.

Same layout as the dark version but with:
- Background: very light blue-white (#f0f7ff) instead of dark navy
- Text: dark navy (#0c1a3a) instead of white
- Cards: pure white with subtle blue border
- Blue elements stay blue (buttons, accents, icons)
- Hero headline gradient: deep blue to mid blue (instead of white to light blue)
- Subtle blue mesh gradient in hero background (very light)

The light mode should feel clean and professional, like Stripe.com — not flat or boring.
```

---

## PAGE 3 — Page d'authentification

```
Design a split-screen authentication page for SnapFolioo.

LEFT PANEL (40% width, dark navy):
- Dark navy background (#030a18) with blue radial glow
- SnapFolioo logo top-left
- Large display text: "Rejoins des milliers de professionnels."
- Below: 3 small testimonial cards stacked, each with avatar, name, role, short quote
- Bottom: soft gradient fade

RIGHT PANEL (60% width, white/light):
- Clean white background
- Centered form, max-width 380px, vertically centered
- "Bienvenue sur SnapFolioo" — Syne bold heading
- Short subtitle
- Large "Continuer avec Google" button — white, border, Google logo, shadow
- Thin divider "ou"
- Email input field
- Password input field (with eye toggle)
- "Se connecter" — full width blue primary button
- Footer link: "Pas de compte ? S'inscrire"
- Very small legal note at bottom

Style: premium, minimal. No decorative clutter. Trust signals only.
Typography: Syne headings, DM Sans body. Blue and white palette.
```

---

## PAGE 4 — Dashboard principal

```
Design the main dashboard for SnapFolioo web app.

Layout:
- Left sidebar (240px): dark navy (#030a18) background
- Main content area: light grey-white background

SIDEBAR:
- SnapFolioo logo at top with icon
- Navigation items with icons (home, briefcase, file-text, image, bar-chart, settings)
- Labels: Tableau de bord, Mes Portfolios, Mes CVs, Mes Bannières, Analytics, Paramètres
- Active item: blue background tint, blue left border
- User avatar + name + email at very bottom

MAIN CONTENT (light mode):
Top: page title "Tableau de bord" + welcome "Bonjour, Alex 👋"

STATS ROW (4 cards side by side):
- Card 1: "3 CVs" — blue icon, big number, label
- Card 2: "2 Portfolios" — blue icon
- Card 3: "5 Bannières" — blue icon
- Card 4: "1,240 Vues" — blue icon

QUICK ACTIONS (horizontal row of 3 cards):
- "+ Nouveau CV" — card with icon, description
- "+ Nouveau Portfolio" — card with icon, description
- "+ Nouvelle Bannière" — card with icon, description

TABS: "Mes Portfolios" | "Mes CVs" | "Mes Bannières"
Below tabs: 3-column grid of content cards, each with thumbnail preview, title, status badge (Publié/Brouillon), action icons

RECENT ACTIVITY (right column, 30% width):
- List of recent edits with relative dates

Style: clean business app. Blue + white. No purple or orange.
Typography: Syne for titles, DM Sans for everything else.
```

---

## PAGE 5 — Éditeur de Portfolio (Studio)

```
Design a full-screen portfolio editor for SnapFolioo, similar to Framer or Webflow editor.

Layout: 3 panels side by side

LEFT SIDEBAR (56px icon-only, expands to 240px):
- Icon tabs stacked vertically: Templates, Sections, Elements, Layers
- When expanded: shows template grid thumbnails with blue hover border
- Dark background (#030a18)

TOP BAR (52px, full width):
- Left: back arrow, editable document title "Mon Portfolio"
- Center: undo, redo icons — device preview buttons (desktop/tablet/mobile)
- Right: "Aperçu" button (outline), "Enregistrer" button (outline), "Publier" (filled blue)
- Thin border-bottom

CENTER CANVAS:
- Light grey background representing the editor viewport
- White portfolio page inside, centered
- Visible section blocks with dashed blue borders when hovered
- Selected section: solid 2px blue border + blue corner handles
- Top ruler with pixel guides
- Empty state: dashed border "+" button centered

RIGHT PROPERTIES PANEL (280px):
- White background, border-left
- Panel title: "Propriétés"
- Sections: Typography, Colors, Spacing, Media
- Font selector, size input, color swatches (blue palette)
- Clean form-like UI

Style: professional creative tool. Clean, precise. Blue selection UI.
```

---

## PAGE 6 — Éditeur de CV

```
Design a resume/CV editor for SnapFolioo with split-screen layout.

LEFT SIDE (45% — form):
- White background
- Top: progress bar "Complétion du CV — 72%" with blue fill
- Accordion sections (collapsed by default):
  Informations personnelles (expanded: name, email, phone, location inputs)
  Expérience professionnelle (+ Add experience button)
  Formation
  Compétences (tags input with blue chips)
  Langues
  Projets
- Each section: card with white background, subtle border, expand/collapse arrow
- "+ Ajouter" buttons in blue outline style

RIGHT SIDE (55% — live preview):
- Light grey background
- Template selector: horizontal scrollable row of 6 small thumbnails above preview
  Active template: blue border highlight
  Template names: Classic, Modern, Minimal, Executive, Creative, Elegant
- Below: A4-proportioned white card showing live CV preview
  CV content updates as form changes

TOP BAR:
- Back button, "Mon CV — Développeur Frontend"
- Right: "Changer de template" outline button, "Aperçu PDF" icon button, "Exporter PDF" blue filled

Style: split form + live preview, clean and functional. Blue + white + light grey.
```

---

## PAGE 7 — Éditeur de Bannière LinkedIn

```
Design a LinkedIn banner image editor for SnapFolioo.

Layout: 3 panels

LEFT SIDEBAR (icon tabs, dark):
- Icons for: Templates, Arrière-plan, Texte, Icônes, Images, Contacts, Calques
- Panel label at top, dark background

TOP BAR:
- Left: back, title "Ma Bannière LinkedIn"
- Center: undo/redo, zoom controls
- Right: "Aperçu LinkedIn" + "Exporter PNG" (blue primary)

CENTER CANVAS AREA:
- Dark grey background
- LinkedIn banner in correct proportions (very wide, short — 4:1 ratio)
- White canvas with template content:
  Name and role text on left
  Abstract blue geometric shapes on right
  Profile photo circle placeholder
- Selected element: blue selection handles
- Canvas is centered with some breathing room

RIGHT PROPERTIES PANEL:
- Shows selected element properties
- For text: font (Syne/DM Sans), size, weight, color picker (blue palette only)
- For shapes: color, opacity, border-radius
- Clean, minimal panel

BOTTOM: layers panel strip showing stacked elements

Style: creative canvas editor. Dark sidebar, light canvas area. Blue + white.
```

---

## PAGE 8 — Portfolio Public (vue visiteur)

```
Design a beautiful public portfolio page viewed by recruiters and clients.

This is NOT an editor. It's the final published result that a visitor sees.

Layout: Full-width, scrolling, clean and elegant.

HERO:
- Full viewport hero section
- Professional photo (circle or square) on left
- Name (large Syne), role title, short tagline
- Social icons: LinkedIn, GitHub, Email
- "Voir mes projets" scroll button

ABOUT:
- 2-column: photo left, bio text right
- Skills/tools: icon grid with labels (dev icons, design icons)

PROJECTS GRID:
- 2-3 column grid
- Each project card: thumbnail, project name, description, tech tags (small blue pills), GitHub/Live links

EXPERIENCE:
- Vertical timeline with company logos, dates, roles, descriptions

CONTACT:
- Clean contact section with email, LinkedIn
- Simple contact form

FOOTER:
- "Créé avec SnapFolioo" small credit link

Style: Clean, impressive, professional. The owner's content is the hero — no SnapFolioo branding domination. Blue accent color for links and tags.
```

---

## PAGE 9 — Analytics

```
Design an analytics dashboard page for SnapFolioo app.

Layout: same sidebar as dashboard + main content

MAIN CONTENT:
- Page title "Analytics" + date range selector (7j / 30j / 90j — pill tabs, right side)

KPI ROW (4 cards):
- Vues totales: big number + trend arrow
- Visiteurs uniques: big number + trend
- Taux de rebond: percentage + trend
- Durée moyenne: time + trend

MAIN CHART (full width):
- Line chart showing daily visits over 30 days
- Blue line with blue fill gradient below
- Minimal axes, no grid clutter

BOTTOM ROW (3 columns):
- Sources de trafic: horizontal bar chart (Direct / LinkedIn / Google / Autre)
- Appareils: simple donut chart (Desktop / Mobile / Tablet) — blue shades only
- Top Referrers: simple list with URL and count

Style: data-forward, clean. Charts in blue only. White cards on light grey background.
```

---

## PAGE 10 — Paramètres

```
Design a settings page for SnapFolioo.

Layout: same sidebar as dashboard. Content: single column, max-width 640px, centered.

SECTION — Profil:
- Avatar upload circle (96px) with camera edit icon on hover
- Nom complet input
- Email input (read-only, with "Vérifié" green badge)
- Bio textarea
- "Enregistrer" blue button

SECTION — Apparence:
- "Mode sombre" — large toggle switch (blue when on)
- "Langue" — dropdown selector (Français / English)

SECTION — Sécurité:
- "Changer de mot de passe" — expand section
- "Connexions" — Google connected row with checkmark badge

SECTION — Danger:
- Red-bordered card: "Supprimer mon compte"
- Warning text, red "Supprimer" destructive button

Each section separated by a thin horizontal divider.
Style: clean settings UI. White cards, clear hierarchy, blue + white palette.
```

---

## PAGE 11 — Pages légales (Confidentialité / CGU)

```
Design a clean legal page for SnapFolioo (Privacy Policy or Terms of Service).

Layout: no sidebar. Minimal header + content + footer.

HEADER:
- SnapFolioo logo (left) + "← Retour" link (right)
- Thin border-bottom

CONTENT (centered, max-width 720px):
- H1: "Politique de Confidentialité" in Syne bold
- Small metadata: "Dernière mise à jour : 4 avril 2026"
- Long-form text content with:
  H2 section titles (Syne)
  Body paragraphs (DM Sans, line-height 1.8)
  Numbered and bulleted lists
- Blue highlighted callout box: important note

FOOTER:
- Same as landing page footer

Style: readable, trustworthy, clean. White background, dark text, blue accents for links and highlights.
```

---

## TIPS POUR DE MEILLEURS RÉSULTATS DANS STITCH

1. **Une page à la fois** — Ne colle pas tout le fichier. Un seul prompt par session.
2. **Ajoute cette phrase à chaque prompt :** "Use only blue (#2563eb, #1d4ed8, #3b82f6), white, and dark navy (#030a18). No purple, no violet, no orange, no green for brand colors."
3. **Référence visuelle** — Ajoute : "Visual style similar to Linear.app, Vercel.com, or Stripe.com."
4. **Itère** — Si le premier résultat n'est pas bon, garde ce qui marche et précise ce qui ne va pas.
5. **Mode clair vs sombre** — Génère les deux variantes séparément pour chaque page clé.
