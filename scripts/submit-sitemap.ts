import { google } from 'googleapis';

async function main() {
  const keyFile = process.env.GOOGLE_APPLICATION_CREDENTIALS || process.env.SERVICE_ACCOUNT_KEY_PATH;
  const siteUrl = process.env.SITE_URL || 'https://snapfolioo.com';
  const sitemapUrl = process.env.SITEMAP_URL || `${siteUrl.replace(/\/$/, '')}/sitemap.xml`;

  if (!keyFile) {
    console.error('ERREUR: définissez GOOGLE_APPLICATION_CREDENTIALS ou SERVICE_ACCOUNT_KEY_PATH vers la clé JSON du service account.');
    process.exit(1);
  }

  console.log('Utilisation du fichier de clef :', keyFile);
  console.log('Site:', siteUrl);
  console.log('Sitemap:', sitemapUrl);

  const auth = new google.auth.GoogleAuth({
    keyFile,
    scopes: ['https://www.googleapis.com/auth/webmasters']
  });

  const client = await auth.getClient();
  const webmasters = google.webmasters({ version: 'v3', auth: client });

  try {
    const res = await webmasters.sitemaps.submit({
      siteUrl,
      feedpath: sitemapUrl
    });
    console.log('Sitemap soumis avec succès:', res.status, res.statusText || 'OK');
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error('Erreur lors de la soumission du sitemap:', message);
    process.exit(1);
  }
}

main();
