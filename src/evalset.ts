// Ground truth for retrieval evaluation. Questions/answers stay in the corpus
// language (data, not code).
// `answer` is a fragment that must appear in a retrieved chunk for the answer
// to count as present. Targeting text rather than a chunk id keeps the ground
// truth valid when the chunk size changes.

export type EvalCase = {
  question: string;
  expectedSource: string;
  answer: string;
};

export const evalSet: EvalCase[] = [
  // auth.md
  { question: "j'ai oublié mon mot de passe, comment le récupérer ?", expectedSource: "auth.md", answer: "mot de passe oublié" },
  { question: "combien de codes de secours reçoit-on avec la double authentification ?", expectedSource: "auth.md", answer: "dix codes de secours" },
  { question: "est-ce que je peux recevoir mes codes 2FA par texto ?", expectedSource: "auth.md", answer: "sms n'est pas support" },
  { question: "comment désactiver une clé API qui a fuité ?", expectedSource: "auth.md", answer: "révoqué" },

  // billing.md
  { question: "quel est le tarif mensuel de la formule Pro ?", expectedSource: "billing.md", answer: "19 $" },
  { question: "suis-je remboursé si je passe à une offre inférieure ?", expectedSource: "billing.md", answer: "aucun remboursement" },
  { question: "puis-je régler par virement bancaire ?", expectedSource: "billing.md", answer: "sepa" },
  { question: "à quelle date la facture est-elle émise ?", expectedSource: "billing.md", answer: "premier jour de chaque mois" },

  // deployment.md
  { question: "quelle commande pour publier mon application en ligne ?", expectedSource: "deployment.md", answer: "nimbus deploy" },
  { question: "comment rendre une variable accessible côté navigateur ?", expectedSource: "deployment.md", answer: "public_" },
  { question: "comment annuler un déploiement qui a cassé la prod ?", expectedSource: "deployment.md", answer: "restaurer" },

  // troubleshooting.md
  { question: "mon build échoue, quelle est la cause la plus courante ?", expectedSource: "troubleshooting.md", answer: "version de node" },
  { question: "mon site affiche une erreur 502, d'où ça vient ?", expectedSource: "troubleshooting.md", answer: "process.env.port" },
  { question: "quel enregistrement DNS configurer pour mon domaine ?", expectedSource: "troubleshooting.md", answer: "cname" },

  // getting-started.md
  { question: "combien de déploiements simultanés sur le plan gratuit ?", expectedSource: "getting-started.md", answer: "trois déploiements" },
];
