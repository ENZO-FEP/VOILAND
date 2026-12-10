import type { Article } from "../types";

const article: Article = {
  slug: "loi-lemoine-changer-assurance-emprunteur",
  title: "Loi Lemoine : changer d'assurance emprunteur à tout moment, mode d'emploi",
  seoTitle: "Loi Lemoine : changer d'assurance emprunteur à tout moment",
  description:
    "Depuis la loi Lemoine, vous pouvez changer d'assurance de prêt immobilier à tout moment, sans frais. Conditions, étapes, délais de la banque et pièges à éviter.",
  publishedAt: "2026-12-10",
  product: "emprunteur",
  intro:
    "L'assurance emprunteur représente souvent une part importante du coût total d'un crédit immobilier. Depuis la loi Lemoine, vous n'êtes plus obligé de garder le contrat proposé par votre banque jusqu'à la fin du prêt : vous pouvez en changer à tout moment, sans frais. Voici comment cela fonctionne, étape par étape.",
  sections: [
    {
      title: "Ce que change la loi Lemoine",
      blocks: [
        {
          type: "p",
          text: "Adoptée le 28 février 2022, la loi Lemoine permet de résilier son assurance emprunteur à tout moment, et plus seulement à la date anniversaire du contrat. Cette possibilité s'applique depuis le 1er juin 2022 aux nouveaux prêts et depuis le 1er septembre 2022 à tous les contrats en cours.",
        },
        {
          type: "ul",
          items: [
            "Aucun frais ni pénalité de résiliation.",
            "Aucune date à respecter : la demande peut être faite à n'importe quel moment de la vie du prêt.",
            "Le changement ne modifie ni le taux, ni la durée de votre crédit.",
          ],
        },
      ],
    },
    {
      title: "La condition essentielle : l'équivalence de garanties",
      blocks: [
        {
          type: "p",
          text: "La banque ne peut pas refuser le nouveau contrat s'il présente un niveau de garanties au moins équivalent à celui exigé dans votre offre de prêt. Pour le vérifier, elle s'appuie sur une liste de critères (garanties décès, perte totale et irréversible d'autonomie, incapacité, invalidité, définitions, franchises…).",
        },
        {
          type: "p",
          text: "C'est l'étape où la plupart des demandes échouent : un contrat moins cher mais aux définitions plus restrictives (par exemple sur l'invalidité professionnelle ou les exclusions liées au métier) sera refusé. D'où l'intérêt de comparer garantie par garantie avant de déposer la demande.",
        },
        {
          type: "note",
          title: "Professions médicales et paramédicales",
          text: "Pour un kinésithérapeute, un infirmier ou un médecin, la définition de l'invalidité (référence à la profession exercée ou à toute activité) change fortement le niveau de protection réel. C'est un point à vérifier en priorité, au-delà du prix.",
        },
      ],
    },
    {
      title: "Les étapes pour changer d'assurance emprunteur",
      blocks: [
        {
          type: "ol",
          items: [
            "Rassembler votre offre de prêt, la fiche standardisée d'information et votre contrat d'assurance actuel.",
            "Comparer les garanties exigées par la banque avec celles du nouveau contrat.",
            "Souscrire le nouveau contrat (il ne prend effet qu'après accord de la banque).",
            "Envoyer à la banque la demande de substitution avec le nouveau contrat.",
            "La banque dispose de 10 jours ouvrés pour répondre ; un refus doit être motivé.",
            "En cas d'accord, la banque émet un avenant à l'offre de prêt, sans frais, et l'ancien contrat est résilié.",
          ],
        },
      ],
    },
    {
      title: "Le questionnaire de santé supprimé dans certains cas",
      blocks: [
        {
          type: "p",
          text: "La loi Lemoine a aussi supprimé le questionnaire médical pour les prêts immobiliers dont la part assurée n'excède pas 200 000 € par personne et dont le remboursement se termine avant le 60e anniversaire de l'emprunteur. Elle a également réduit le délai du droit à l'oubli à 5 ans après la fin du protocole thérapeutique pour les pathologies cancéreuses et l'hépatite C.",
        },
      ],
    },
    {
      title: "Quand est-ce intéressant de changer ?",
      blocks: [
        {
          type: "p",
          text: "Le gain dépend surtout de votre âge, de votre profession, du capital restant dû et de la durée restante du prêt. Un changement réalisé dans les premières années du crédit a en général plus d'impact, car il reste davantage de cotisations à payer. À l'inverse, un nouveau contrat doit être comparé garantie par garantie : économiser sur la cotisation ne doit pas se faire au détriment de votre protection.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Puis-je changer d'assurance emprunteur à tout moment ?",
      answer:
        "Oui. Depuis la loi Lemoine, la résiliation est possible à tout moment, sans frais, pour tous les prêts immobiliers, à condition que le nouveau contrat présente des garanties équivalentes à celles exigées par la banque.",
    },
    {
      question: "Combien de temps la banque a-t-elle pour répondre ?",
      answer:
        "La banque dispose de 10 jours ouvrés à compter de la réception de la demande complète. Tout refus doit être motivé et préciser les garanties manquantes.",
    },
    {
      question: "La banque peut-elle modifier mon taux si je change d'assurance ?",
      answer:
        "Non. La substitution d'assurance ne peut pas entraîner de modification du taux du crédit ni de frais supplémentaires.",
    },
  ],
  sources: [
    {
      label: "Loi n° 2022-270 du 28 février 2022 (Légifrance)",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000045250938",
    },
    {
      label: "Assurance emprunteur : changer de contrat (Service-Public.fr)",
      url: "https://www.service-public.fr/particuliers/vosdroits/F34213",
    },
  ],
};

export default article;
