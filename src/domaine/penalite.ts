/**
 * Le calcul du comptoir.
 *
 * Les `.feature` disent ce qui doit être vrai ; ce fichier dit comment on le calcule.
 *
 * LE CONTRAT, tel qu'il est écrit dans les scénarios
 *
 * - la pénalité par jour ouvré de retard, week-end non compté ;
 * - les bornes sont exclues : ni la date d'échéance ni la date de rendu ne comptent ;
 * - le plafond par prêt, quel que soit le nombre de jours ;
 * - la caution n'est rendue qu'une fois la pénalité réglée.
 *
 * Les montants sont dans `features/*.feature` et dans les constantes nommées ci-dessous.
 */

/** Montant de la caution, en euros. */
export const CAUTION = 30;

/** Barème du contrat f1, par jour ouvré de retard. */
const PENALITE_PAR_JOUR_OUVRE = 1.5;

/** Plafond du contrat f1, par prêt. */
const PLAFOND = 15;

/** Durée d'un jour en millisecondes, pour avancer de date en date. */
const MS_PAR_JOUR = 24 * 60 * 60 * 1000;

/**
 * Convertit une date ISO (AAAA-MM-JJ) en instant UTC, en refusant les dates invalides.
 *
 * @param date date au format ISO (AAAA-MM-JJ)
 * @returns le nombre de millisecondes depuis l'époque Unix
 */
function instantUtc(date: string): number {
  const parties = date.split('-');
  if (parties.length !== 3) {
    throw new RangeError('date invalide');
  }
  const [annee, mois, jour] = parties.map(Number);
  const instant = Date.UTC(annee, mois - 1, jour);
  const verifiee = new Date(instant);
  if (
    Number.isNaN(instant) ||
    verifiee.getUTCFullYear() !== annee ||
    verifiee.getUTCMonth() !== mois - 1 ||
    verifiee.getUTCDate() !== jour
  ) {
    throw new RangeError('date invalide');
  }
  return instant;
}

/**
 * Nombre de jours ouvrés (lundi-vendredi) écoulés entre l'échéance et le rendu, bornes exclues.
 *
 * @param echeance date de retour attendue, au format ISO (AAAA-MM-JJ)
 * @param rendu date de retour réelle, au format ISO (AAAA-MM-JJ)
 * @returns le nombre de jours ouvrés strictement compris entre les deux dates
 */
export function joursOuvresEntre(echeance: string, rendu: string): number {
  const debut = instantUtc(echeance);
  const fin = instantUtc(rendu);
  let jours = 0;
  for (let instant = debut + MS_PAR_JOUR; instant < fin; instant += MS_PAR_JOUR) {
    const jourSemaine = new Date(instant).getUTCDay();
    if (jourSemaine >= 1 && jourSemaine <= 5) {
      jours += 1;
    }
  }
  return jours;
}

/**
 * Pénalité due pour un nombre de jours ouvrés de retard, plafonnée.
 *
 * @param jours nombre de jours ouvrés de retard
 * @returns la pénalité en euros, jamais au-delà du plafond
 */
export function penalite(jours: number): number {
  if (!Number.isInteger(jours) || jours < 0) {
    throw new RangeError('nombre de jours ouvrés invalide');
  }
  return Math.min(jours * PENALITE_PAR_JOUR_OUVRE, PLAFOND);
}

/**
 * Montant retenu sur la caution à la restitution.
 *
 * @param jours nombre de jours ouvrés de retard
 * @param regle vrai si la pénalité a été réglée
 * @returns la retenue en euros, ou null tant que la pénalité n'est pas réglée
 */
export function retenueCaution(jours: number, regle: boolean): number | null {
  if (!regle) return null;
  return Math.min(penalite(jours), CAUTION);
}
