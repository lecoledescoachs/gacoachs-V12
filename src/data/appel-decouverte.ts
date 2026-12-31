// Appel de 10 minutes avec le directeur, proposé sur toutes les pages pros.
// Un seul événement Calendly : le nom du programme est ajouté au lien (réponse n° 5 préremplie, « Programme repéré », + utm_content).
// Si l'ordre des questions change dans Calendly, adapter « a5 » plus bas.
import { FILMS } from './films-longs';
export const LIEN = 'https://calendly.com/ga-coachs/10-min-avec-le-directeur-de-ga-coachs';
const WHATSAPP = '33769859256';

export { PROS as APPELS } from './appel-textes';
const PRECISION: Record<string, string> = { clinique: 'clinique', 'maison-sante': 'maison de santé', collectivites: 'collectivité', gestes: 'gestes et postures', camping: 'camping', hotel: 'hôtel', bar: 'bar', restaurant: 'restaurant', evjf: 'EVJF ou EVG', course: 'course ou marche', conference: '' };
const sujet = (k: string) => k === 'boost' ? 'programmes BOOST' : `${FILMS[k].nom.replace('™', '')}${PRECISION[k] ? ` (${PRECISION[k]})` : ''}`;
export const lienAppel = (k: string) => `${LIEN}?utm_source=gacoachs.fr&utm_medium=site&utm_content=${k}&a5=${encodeURIComponent(sujet(k))}`;
export const lienWhatsapp = (k: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(`Bonjour Garry, je vous écris depuis gacoachs.fr, au sujet de : ${sujet(k)}. `)}`;
