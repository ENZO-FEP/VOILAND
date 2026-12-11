import type { Article } from "../types";

/*
 * Exemples chiffrés : calculés avec les grilles moyennes du simulateur
 * (src/config/emprunteur-hypotheses.ts). Contrat bancaire : taux sur le capital
 * initial selon l'âge à la souscription. Contrat délégué : taux sur le capital
 * restant dû selon l'âge atteint, non-fumeur. Montants arrondis.
 */
const article: Article = {
  slug: "assurance-emprunteur-combien-economiser",
  title: "Assurance emprunteur : combien pouvez-vous vraiment économiser ? Exemples chiffrés",
  seoTitle: "Assurance emprunteur : combien économiser ? Exemples",
  description:
    "Changer d'assurance de prêt peut faire baisser le coût de votre crédit. Ce qui fait varier l'économie, trois exemples chiffrés et les cas où le gain est faible.",
  publishedAt: "2026-12-11",
  product: "emprunteur",
  intro:
    "« Combien je peux économiser en changeant d'assurance emprunteur ? » C'est la première question que l'on me pose. La réponse honnête : cela dépend de votre âge, de votre prêt et du moment où vous changez. Parfois le gain se compte en milliers d'euros, parfois il est trop faible pour justifier la démarche. Voici comment l'estimer, avec trois exemples chiffrés.",
  clientCases: [
    {
      name: "Bénédicte",
      profile: "kinésithérapeute, 46 ans",
      saving: "14 980 €",
      detail: "économisés en changeant d'assurance emprunteur.",
    },
  ],
  sections: [
    {
      title: "Pourquoi le contrat de la banque coûte souvent plus cher",
      blocks: [
        {
          type: "p",
          text: "Le contrat proposé par la banque est en général un contrat « groupe » : il mutualise le risque entre tous les emprunteurs, jeunes ou moins jeunes. Sa cotisation est le plus souvent calculée sur le capital emprunté au départ. Elle reste donc identique pendant toute la durée du prêt, même lorsque vous avez déjà remboursé une bonne partie du capital.",
        },
        {
          type: "p",
          text: "Un contrat individuel (on parle de délégation d'assurance) est tarifé selon votre profil : âge, état de santé, profession, tabac. Beaucoup de ces contrats calculent la cotisation sur le capital restant dû : elle diminue au fil des remboursements. C'est cet écart, accumulé sur plusieurs années, qui crée l'économie.",
        },
      ],
    },
    {
      title: "Les cinq facteurs qui font varier l'économie",
      blocks: [
        {
          type: "ul",
          items: [
            "Votre âge : plus vous êtes jeune, plus l'écart avec un contrat groupe est en général important.",
            "La durée restante du prêt : plus il reste d'années à payer, plus l'économie cumulée peut être élevée.",
            "Le capital restant dû : un prêt presque remboursé laisse peu de marge.",
            "La quotité assurée : un couple assuré à 100 % chacun (200 % au total) paie deux cotisations, l'économie est donc doublée elle aussi.",
            "Votre profil : tabac, santé, profession et sports à risque peuvent réduire, voire annuler, l'intérêt d'un changement.",
          ],
        },
      ],
    },
    {
      title: "Trois exemples chiffrés",
      blocks: [
        {
          type: "note",
          title: "Exemples illustratifs",
          text: "Ces exemples ne sont pas des devis. Ils sont calculés avec des tarifs moyens indicatifs (les mêmes que notre simulateur), pour des non-fumeurs sans problème de santé particulier. Votre propre économie peut être plus faible ou plus élevée : seule une étude de votre dossier permet de la connaître.",
        },
        {
          type: "p",
          text: "Exemple 1 : un couple de 32 ans qui vient d'emprunter. Prêt de 250 000 € sur 25 ans au taux de 3,2 %, chacun assuré à 100 %. Avec le contrat groupe de la banque, la cotisation est d'environ 133 € par mois pour le couple, soit environ 40 000 € sur 25 ans. Avec un contrat individuel calculé sur le capital restant dû, elle démarre autour de 46 € par mois puis baisse au fil du prêt, pour un coût total d'environ 14 500 €. Différence estimée : environ 25 500 € sur la durée du prêt.",
        },
        {
          type: "p",
          text: "Exemple 2 : un emprunteur de 45 ans qui a signé il y a 2 ans. Prêt de 200 000 € sur 20 ans à 3,6 %, assuré à 100 %, environ 186 000 € restant dus. Il paie environ 67 € par mois, soit environ 14 400 € sur les 18 années restantes. Un contrat individuel coûterait environ 7 400 € sur la même période. Différence estimée : environ 7 000 €.",
        },
        {
          type: "p",
          text: "Exemple 3 : un emprunteur de 52 ans dont le prêt se termine dans 4 ans. Prêt de 120 000 € sur 15 ans à 1,5 %, signé il y a 11 ans, environ 35 000 € restant dus. Il paie environ 40 € par mois, soit environ 1 900 € jusqu'à la fin. Un contrat individuel coûterait environ 300 €. Différence estimée : environ 1 600 €. Le pourcentage paraît élevé, mais le montant reste modeste : il faut le mettre en balance avec la démarche et avec les garanties du nouveau contrat.",
        },
      ],
    },
    {
      title: "Quand l'économie est faible, voire nulle",
      blocks: [
        {
          type: "ul",
          items: [
            "Le prêt arrive à son terme : il reste trop peu de cotisations à payer.",
            "Votre contrat actuel est déjà un contrat individuel bien placé, ou un contrat groupe négocié à un tarif bas.",
            "Vous êtes fumeur, ou votre état de santé entraîne une surprime ou des exclusions.",
            "Vous avez plus de 60 ans environ : les tarifs individuels augmentent avec l'âge et l'écart se réduit.",
            "Votre prêt dépasse 200 000 € par personne ou se termine après vos 60 ans : un questionnaire de santé est alors demandé, ce qui peut modifier le tarif.",
          ],
        },
        {
          type: "p",
          text: "Dans ces situations, je préfère vous le dire franchement : garder votre contrat actuel peut être la meilleure option.",
        },
      ],
    },
    {
      title: "Le piège : économiser sur la cotisation, perdre sur la protection",
      blocks: [
        {
          type: "p",
          text: "Deux contrats au même prix peuvent protéger très différemment. Avant de comparer les cotisations, il faut comparer les garanties : décès, perte totale et irréversible d'autonomie, incapacité de travail, invalidité, mais aussi les franchises, les exclusions et surtout les définitions.",
        },
        {
          type: "note",
          title: "Indépendants et professions de santé",
          text: "Pour un kinésithérapeute, un infirmier, un médecin ou un artisan, la question clé est la suivante : l'invalidité est-elle appréciée par rapport à votre métier, ou par rapport à n'importe quelle activité ? Un contrat moins cher qui ne vous indemnise que si vous ne pouvez plus exercer aucune activité vous protège beaucoup moins. C'est le premier point que je vérifie.",
        },
        {
          type: "p",
          text: "Bonne nouvelle : la banque ne peut accepter le nouveau contrat que s'il offre un niveau de garanties au moins équivalent à celui exigé dans votre offre de prêt. Cette règle d'équivalence protège l'emprunteur, à condition de bien la vérifier avant de signer.",
        },
      ],
    },
    {
      title: "Comment connaître votre économie réelle",
      blocks: [
        {
          type: "ol",
          items: [
            "Retrouvez votre tableau d'amortissement et le montant de votre cotisation d'assurance actuelle (il figure dans l'offre de prêt ou sur vos relevés).",
            "Faites une première estimation avec le simulateur ci-dessous : elle prend en compte votre âge, votre prêt et la durée restante.",
            "Si le gain est significatif, une étude personnalisée permet de comparer des contrats réels, garantie par garantie, avec un tarif ferme.",
            "Le changement se fait ensuite à tout moment, sans frais, grâce à la loi Lemoine : la banque a 10 jours ouvrés pour répondre.",
          ],
        },
      ],
    },
  ],
  faq: [
    {
      question: "Combien peut-on économiser en changeant d'assurance emprunteur ?",
      answer:
        "Cela dépend de votre âge, du capital restant dû, de la durée restante et de votre profil. Sur un prêt récent souscrit jeune, la différence peut atteindre plusieurs milliers d'euros ; sur un prêt presque remboursé, elle est souvent faible. Seule une étude de votre dossier permet de la chiffrer.",
    },
    {
      question: "Changer d'assurance emprunteur modifie-t-il le taux de mon crédit ?",
      answer:
        "Non. La substitution d'assurance ne peut pas entraîner de modification du taux du prêt ni de frais de la part de la banque.",
    },
    {
      question: "Est-ce intéressant de changer d'assurance en fin de prêt ?",
      answer:
        "Rarement. Plus il reste peu d'années, plus l'économie cumulée est faible. Il est préférable de comparer dès les premières années du crédit.",
    },
    {
      question: "Un contrat moins cher protège-t-il moins bien ?",
      answer:
        "Pas forcément, mais il faut le vérifier. La banque exige des garanties équivalentes ; au-delà de cette exigence, les définitions de l'invalidité et les exclusions liées au métier doivent être comparées avec attention.",
    },
  ],
  sources: [
    {
      label: "Loi n° 2022-270 du 28 février 2022, dite loi Lemoine (Légifrance)",
      url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000045250938",
    },
    {
      label: "Assurance emprunteur : changer de contrat (Service-Public.fr)",
      url: "https://www.service-public.fr/particuliers/vosdroits/F34213",
    },
  ],
};

export default article;
