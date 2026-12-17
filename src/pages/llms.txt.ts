import type { APIRoute } from 'astro';
import { site, canopyTypes, buyingHelp } from '../data/site';
import { projects } from '../data/projects';

export const GET: APIRoute = () => {
  const u = (p: string) => new URL(p, site.url).href;
  const body = `# SBI School Canopies

> SBI Ltd (Sun Blinds Installations), established ${site.founded}, designs, supplies and installs school canopies, covered walkways, outdoor classroom canopies and school awnings for schools and nurseries in London and the Home Counties (Surrey, Kent, Essex, Hertfordshire, Buckinghamshire, Berkshire). Freephone ${site.phone}, open 24 hours. Email ${site.email}. Free site surveys and fixed written quotes.

Key facts:
- Canopies: aluminium frames with 16mm or 35mm structured polycarbonate roofs (clear, opal or bronze), wall-mounted or free-standing, projection up to 4m (16mm) or 6m (35mm), any length, any RAL frame colour.
- 10-year guarantee and 25-year life expectancy on SBI's aluminium and polycarbonate canopies.
- ${projects.length} school projects in London, Croydon, Sutton and Kent, listed below.

## Canopy types
${canopyTypes.map((t) => `- [${t.name}](${u(t.href)}): ${t.line}`).join('\n')}

## Buying help
${buyingHelp.map((b) => `- [${b.title}](${u(b.href)}): ${b.line}`).join('\n')}

## School projects
${projects.map((p) => `- [${p.school}, ${p.town}](${u(`/case-studies/${p.slug}/`)}): ${p.summary}`).join('\n')}

## Company
- [About SBI](${u('/about/')})
- [Areas covered](${u('/areas/')})
- [Contact](${u('/contact/')})
- [Main SBI website](${site.mainSite})
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
