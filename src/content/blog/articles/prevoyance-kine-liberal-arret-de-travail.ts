import type { Article } from "../types";

/*
 * Montants CARPIMKO vérifiés le 18/12/2026 sur carpimko.com (pages
 * « En cas d'incapacité ou d'invalidité » et « Cotisation invalidité-décès »).
 * À revérifier chaque début d'année.
 */
const article: Article = {
  slug: "prevoyance-kine-liberal-arret-de-travail",
  title: "Kiné libéral : ce que vous touchez vraiment en cas d'arrêt de travail",
  seoTitle: "Prévoyance kiné libéral : arrêt de travail et CARPIMKO",
  description:
    "Arrêt maladie, accident, invalidité : ce que versent la CPAM et la CARPIMKO à un kinésithérapeute libéral, ce qu'il manque, et comment bien choisir sa prévoyance.",
  publishedAt: "2026-12-18",
  product: "prevoyance",
  intro:
    "Une entorse, une opération du dos, un burn-out : pour un kinésithérapeute libéral, l'arrêt de travail arrive plus vite qu'on ne le pense, et c'est un métier physique. Pourtant, beaucoup de kinés que je rencontre ne savent pas précisément ce qu'ils toucheraient s'ils devaient s'arrêter. Voici ce que prévoient les régimes obligatoires, où sont les trous, et comment les combler.",
  sections: [
    {
      title: "Du 4e au 90e jour : les indemnités de la CPAM",
      blocks: [
        {
          type: "p",
          text: "Depuis juillet 2021, les professionnels libéraux de santé sont indemnisés par leur CPAM pendant les 90 premiers jours d'arrêt. Les 3 premiers jours ne sont pas payés (délai de carence) : l'indemnisation commence au 4e jour.",
        },
        {
          type: "p",
          text: "Le montant dépend de vos revenus professionnels des trois dernières années, dans la limite d'un plafond fixé chaque année. Un kiné qui gagne bien sa vie touche donc une indemnité plafonnée, souvent loin de son revenu réel.",
        },
      ],
    },
    {
      title: "À partir du 91e jour : la CARPIMKO prend le relais… avec un forfait",
      blocks: [
        {
          type: "p",
          text: "Au-delà de 90 jours, c'est votre caisse de retraite, la CARPIMKO, qui verse des allocations journalières, pendant 3 ans au maximum. Point essentiel : ce montant est forfaitaire. Il est le même que vous gagniez 30 000 € ou 90 000 € par an.",
        },
        {
          type: "ul",
          items: [
            "Allocation journalière : 55,44 € par jour en 2026, soit environ 1 660 € par mois.",
            "Majoration de 8,06 € par jour par enfant à charge, et de 20,16 € par jour si vous avez besoin de l'aide d'une tierce personne.",
            "En cas de reprise partielle d'activité : 27,72 € par jour.",
          ],
        },
        {
          type: "note",
          title: "Attention : rien n'est automatique",
          text: "Votre arrêt n'est pas transmis par la CPAM à la CARPIMKO. Vous devez le déclarer vous-même, dans les 6 mois suivant le premier jour d'arrêt, et être à jour de toutes vos cotisations. Avec un délai de paiement ou une mise en demeure non réglée, vous ne serez pas indemnisé.",
        },
      ],
    },
    {
      title: "Après 3 ans : la rente d'invalidité",
      blocks: [
        {
          type: "p",
          text: "Si l'incapacité dure, la CARPIMKO verse une rente d'invalidité à partir de la 4e année :",
        },
        {
          type: "ul",
          items: [
            "Invalidité totale : 20 160 € par an, soit 1 680 € par mois.",
            "Invalidité partielle : 10 080 € par an, soit 840 € par mois.",
          ],
        },
        {
          type: "p",
          text: "Ces prestations sont imposables (sauf la majoration pour tierce personne). En contrepartie, la cotisation invalidité-décès est obligatoire et identique pour tous : 1 022 € en 2026.",
        },
      ],
    },
    {
      title: "Ce qu'il manque : un exemple concret",
      blocks: [
        {
          type: "p",
          text: "Prenons un kiné qui dégage 4 000 € de revenu par mois et qui doit s'arrêter 6 mois après une opération. Les 3 premiers jours ne sont pas indemnisés. Jusqu'au 90e jour, il perçoit les indemnités de la CPAM, plafonnées. À partir du 91e jour, il ne touche plus qu'environ 1 660 € par mois de la CARPIMKO.",
        },
        {
          type: "p",
          text: "Pendant ce temps, les charges du cabinet continuent de tomber : loyer, crédit du matériel, cotisations, logiciel, éventuellement le salaire d'un secrétariat. Et le crédit de la résidence principale aussi. C'est ce double écart, revenu personnel et frais professionnels, que la prévoyance doit combler.",
        },
        {
          type: "note",
          title: "Exemple illustratif",
          text: "Cet exemple simplifié ne remplace pas une étude personnalisée : vos droits exacts dépendent de vos revenus, de votre situation familiale et de vos contrats en cours.",
        },
      ],
    },
    {
      title: "Bien choisir sa prévoyance de kiné : les 5 points à vérifier",
      blocks: [
        {
          type: "ol",
          items: [
            "Les indemnités journalières : un montant cohérent avec votre revenu réel, et une franchise adaptée (par exemple courte en cas d'accident ou d'hospitalisation).",
            "La définition de l'invalidité : est-elle appréciée par rapport à votre métier de kiné, ou par rapport à n'importe quelle activité ? Pour un métier physique, c'est le point le plus important.",
            "Le barème d'invalidité : un taux calculé sur votre capacité à exercer votre profession vous protège beaucoup mieux qu'un barème purement « fonctionnel ».",
            "Les exclusions : mal de dos, troubles psychiques (burn-out, dépression)… certains contrats ne les couvrent que sous conditions, par exemple en cas d'hospitalisation.",
            "Les frais généraux : une garantie spécifique peut rembourser les charges fixes du cabinet pendant votre arrêt.",
          ],
        },
        {
          type: "p",
          text: "Les cotisations d'un contrat de prévoyance « Madelin » sont en principe déductibles de votre bénéfice imposable, dans certaines limites. Le coût réel est donc inférieur à la cotisation affichée.",
        },
      ],
    },
    {
      title: "Mon conseil",
      blocks: [
        {
          type: "p",
          text: "Ressortez votre contrat actuel et vérifiez trois choses : le montant des indemnités journalières, la franchise, et la définition de l'invalidité. Si vous n'en avez pas, ou si vous ne savez pas répondre, c'est le moment de faire le point. Le simulateur ci-dessous vous donne une première idée de vos besoins en quelques minutes.",
        },
      ],
    },
  ],
  faq: [
    {
      question: "Combien touche un kiné libéral en arrêt de travail ?",
      answer:
        "Du 4e au 90e jour, la CPAM verse des indemnités calculées sur vos revenus, dans la limite d'un plafond. À partir du 91e jour, la CARPIMKO verse un forfait de 55,44 € par jour en 2026, pendant 3 ans au maximum, quel que soit votre revenu.",
    },
    {
      question: "La CARPIMKO est-elle prévenue automatiquement de mon arrêt ?",
      answer:
        "Non. Vous devez déclarer vous-même votre arrêt à la CARPIMKO, en ligne, dans les 6 mois suivant le premier jour d'arrêt, et être à jour de vos cotisations.",
    },
    {
      question: "Que verse la CARPIMKO en cas d'invalidité ?",
      answer:
        "À partir de la 4e année d'incapacité, une rente de 20 160 € par an en cas d'invalidité totale, ou de 10 080 € par an en cas d'invalidité partielle.",
    },
    {
      question: "Une prévoyance de kiné est-elle déductible des impôts ?",
      answer:
        "Les cotisations d'un contrat de prévoyance souscrit dans le cadre de la loi Madelin sont en principe déductibles du bénéfice imposable, dans certaines limites.",
    },
  ],
  sources: [
    {
      label: "En cas d'incapacité ou d'invalidité (CARPIMKO)",
      url: "https://www.carpimko.com/je-suis-en-activite/ma-prevoyance/incapacite-ou-dinvalidite",
    },
    {
      label: "Cotisation invalidité-décès (CARPIMKO)",
      url: "https://www.carpimko.com/je-suis-en-activite/ma-prevoyance/cotisation-invalidite-deces",
    },
    {
      label: "Arrêt maladie des professions libérales (ameli.fr)",
      url: "https://www.ameli.fr/assure/remboursements/indemnites-journalieres-maladie-maternite-paternite/arret-maladie-profession-liberale",
    },
  ],
};

export default article;
