/**
 * Paramètres du comptoir.
 *
 * Aucun secret n'est écrit dans le dépôt : la valeur vient de l'environnement.
 * Le fichier `.env` local est ignoré par Git et n'est jamais lu par un agent.
 */

export const JETON_API_COMPTOIR = process.env.JETON_API_COMPTOIR ?? '';
