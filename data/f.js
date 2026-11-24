/* Partie F – Prévoyance (Genially « La prévoyance »).
   Convention : dans chaque question, la PREMIÈRE proposition est la bonne ; l'appli mélange à l'affichage.
   Chaque énoncé doit se comprendre seul (les questions sont tirées au hasard) : jamais « Et… », « Même… » ni phrase à compléter. */
window.CONTENU = window.CONTENU || {};

CONTENU.f1 = {
  essentiel: [
    "On assure ses biens matériels ; la prévoyance protège ce qui compte le plus : la personne et ses revenus.",
    "La prévoyance couvre les événements qui font perdre des revenus : maladie, accident, maternité, arrêt de travail, invalidité, décès.",
    "Quatre piliers, de la base au sommet : régime de base, régime complémentaire obligatoire, prévoyance collective, prévoyance individuelle.",
    "La loi de mensualisation oblige l'employeur à maintenir une partie du salaire en cas d'arrêt maladie ou accident.",
    "La prévoyance individuelle est souscrite librement, auprès de l'assureur de son choix."
  ],
  sections: [
    {t:"Pourquoi la prévoyance ?", h:`
      <p>Nous assurons volontiers les biens que nous possédons : la voiture, la maison. Mais un arrêt de travail, une invalidité ou un décès menacent directement les revenus du foyer.</p>
      <p>En cas de maladie, d'accident, de perte d'autonomie ou de décès, la couverture du régime obligatoire existe mais reste <b>insuffisante</b>. Le métier du conseiller : protéger ses clients contre l'ensemble des aléas de la vie.</p>`},
    {t:"Les quatre piliers", h:`
      <table><tr><th>Pilier</th><th>Rôle</th></tr>
      <tr><td>1. Le régime de base</td><td>Couvre les risques ou événements qui entraînent une perte de revenus : maladie, accident, maternité, arrêt de travail, décès</td></tr>
      <tr><td>2. Le régime complémentaire obligatoire</td><td>La loi de mensualisation oblige l'employeur à maintenir un certain niveau de salaire en cas d'arrêt pour maladie ou accident</td></tr>
      <tr><td>3. La prévoyance collective</td><td>Contrat souscrit par l'entreprise pour protéger le salarié, en complément du régime obligatoire. Elle peut être obligatoire ou facultative</td></tr>
      <tr><td>4. La prévoyance individuelle</td><td>Contrats individuels souscrits de façon volontaire et facultative auprès de l'assureur de son choix</td></tr></table>`},
    {t:"Les trois risques", h:`
      <table><tr><th>Risque</th><th>Caractère</th></tr>
      <tr><td>Arrêt de travail (incapacité)</td><td>Temporaire : impossibilité d'exercer son activité, 3 ans maximum</td></tr>
      <tr><td>Invalidité</td><td>Permanent : inaptitude partielle ou totale, après consolidation</td></tr>
      <tr><td>Décès</td><td>Versement d'un capital aux proches</td></tr></table>`}
  ],
  chiffres: [
    ["Les 4 piliers de la prévoyance","Régime de base, complémentaire obligatoire, collective, individuelle"],
    ["Pilier qui repose sur la loi de mensualisation","Le régime complémentaire obligatoire"],
    ["Prévoyance collective","Souscrite par l'entreprise, obligatoire ou facultative"],
    ["Prévoyance individuelle","Volontaire, facultative, assureur au choix"]
  ],
  qcm: [
    {q:"Quels sont les quatre piliers de la prévoyance, de la base au sommet ?", o:["Régime de base, régime complémentaire obligatoire, prévoyance collective, prévoyance individuelle","Prévoyance individuelle, collective, régime de base, mutuelle","Santé, invalidité, décès, retraite","Sécurité sociale, mutuelle, assurance vie, épargne"], e:"La pyramide part du régime de base et monte jusqu'à la prévoyance individuelle."},
    {q:"Contre quels événements la prévoyance protège-t-elle ?", o:["Ceux qui entraînent une perte de revenus : maladie, accident, maternité, arrêt de travail, décès","Les dommages causés à la voiture","Le vol au domicile","Les dégâts des eaux"], e:"La prévoyance protège la personne et ses revenus, pas ses biens."},
    {q:"Sur quelle loi repose le régime complémentaire obligatoire en cas d'arrêt de travail ?", o:["La loi de mensualisation","La loi Évin","La loi Badinter","La loi Hamon"], e:"La loi de mensualisation oblige l'employeur à maintenir une partie du salaire."},
    {q:"Qui souscrit un contrat de prévoyance collective ?", o:["L'entreprise, pour protéger ses salariés","Le salarié, auprès de l'assureur de son choix","La caisse primaire d'assurance maladie","Le conjoint du salarié"], e:"La prévoyance collective est souscrite par l'entreprise ; elle peut être obligatoire ou facultative."},
    {q:"Comment se souscrit une prévoyance individuelle ?", o:["Volontairement et de façon facultative, auprès de l'assureur de son choix","Obligatoirement, par l'employeur","Automatiquement avec la carte Vitale","Uniquement après un premier arrêt de travail"], e:"Ce sont des contrats individuels, souscrits librement."},
    {q:"Que constate-t-on sur la couverture du régime obligatoire en cas de maladie, d'accident, de perte d'autonomie ou de décès ?", o:["Elle existe mais reste insuffisante","Elle couvre la totalité des revenus","Elle n'existe pas","Elle est réservée aux fonctionnaires"], e:"C'est tout l'argument de la prévoyance : compléter une protection de base insuffisante."},
    {q:"Une prévoyance collective d'entreprise est-elle forcément obligatoire pour le salarié ?", o:["Non, elle peut être obligatoire ou facultative","Oui, toujours","Non, elle est toujours facultative","Oui, sauf pour les cadres"], e:"Selon le contrat, l'adhésion peut être obligatoire ou facultative."}
  ]
};

CONTENU.f2 = {
  essentiel: [
    "L'incapacité temporaire de travail est l'impossibilité d'exercer son activité, constatée médicalement, pendant 3 ans maximum.",
    "ITT (incapacité temporaire totale) à 100 %, ITP (incapacité temporaire partielle) entre 1 et 99 %.",
    "Régime de base : 3 jours de carence (aucun en régime local), puis 50 % du salaire journalier, salaire retenu plafonné à 1,4 SMIC (2 613 € par mois au 01/04/2026).",
    "Loi de mensualisation : dès 1 an d'ancienneté et à partir du 8e jour, l'employeur complète, 90 % puis 66 % du salaire brut selon l'ancienneté.",
    "Fonctionnaires : congé maladie ordinaire (CMO), congé longue maladie (CLM), congé longue durée (CLD)."
  ],
  sections: [
    {t:"L'arrêt de travail", h:`
      <p>Un salarié est déclaré en arrêt de travail en cas de constat médical à la suite d'un accident ou d'une maladie. L'incapacité temporaire de travail correspond à une impossibilité d'exercer son activité professionnelle, pendant <b>3 ans maximum</b>.</p>
      <table><tr><th>Taux</th><th>Nom</th><th>Arrêt</th></tr>
      <tr><td>100 %</td><td>ITT : incapacité temporaire totale</td><td>Total</td></tr>
      <tr><td>Entre 1 et 99 %</td><td>ITP : incapacité temporaire partielle</td><td>Partiel</td></tr></table>`},
    {t:"L'indemnisation par le régime de base", h:`
      <ul><li><b>3 jours de carence</b> : rien n'est versé pendant les 3 premiers jours. Pas de jour de carence en <b>régime local</b>.</li>
      <li>Ensuite, une indemnité égale à <b>50 % du salaire journalier de base</b>.</li>
      <li>Le salaire pris en compte est plafonné à <b>1,4 SMIC mensuel</b>, soit 2 613 € au 01/04/2026.</li></ul>`},
    {t:"Le complément employeur : la loi de mensualisation", h:`
      <p>À partir d'<b>un an d'ancienneté</b> et du <b>8e jour d'arrêt</b> pour maladie ou accident (hors accident du travail), la loi impose à l'employeur de compléter le régime obligatoire, pendant 2 à 6 mois au maximum.</p>
      <table><tr><th>Ancienneté</th><th>90 % du salaire brut</th><th>Puis 66 % du salaire brut</th></tr>
      <tr><td>1 à 5 ans</td><td>30 premiers jours</td><td>30 jours suivants</td></tr>
      <tr><td>6 à 10 ans</td><td>40 jours</td><td>40 jours</td></tr>
      <tr><td>11 à 15 ans</td><td>50 jours</td><td>50 jours</td></tr>
      <tr><td>16 à 20 ans</td><td>60 jours</td><td>60 jours</td></tr>
      <tr><td>21 à 25 ans</td><td>70 jours</td><td>70 jours</td></tr>
      <tr><td>26 à 30 ans</td><td>80 jours</td><td>80 jours</td></tr>
      <tr><td>30 ans et plus</td><td>90 jours</td><td>90 jours</td></tr></table>
      <p class="note">Règle : 30 jours à 90 % puis 30 jours à 66 %, et 10 jours de plus dans chaque tranche par tranche de 5 ans d'ancienneté.</p>`},
    {t:"Le cas des fonctionnaires", h:`
      <p>Trois types de congés maladie :</p>
      <ul><li><b>CMO</b> : congé maladie ordinaire.</li>
      <li><b>CLM</b> : congé longue maladie.</li>
      <li><b>CLD</b> : congé longue durée.</li></ul>
      <p>Le <b>CMO</b> dure 6 mois consécutifs, renouvelables 6 mois au maximum. Le salaire est maintenu en totalité les 3 premiers mois ; ensuite, la rémunération brute (traitement indiciaire) est réduite de moitié, pendant 9 mois au maximum.</p>`}
  ],
  chiffres: [
    ["Durée maximale de l'incapacité temporaire","3 ans"],
    ["ITT","Incapacité temporaire totale, 100 %"],
    ["ITP","Incapacité temporaire partielle, 1 à 99 %"],
    ["Jours de carence du régime de base","3 jours (0 en régime local)"],
    ["Indemnité journalière du régime de base","50 % du salaire journalier"],
    ["Plafond du salaire retenu","1,4 SMIC, soit 2 613 € par mois (01/04/2026)"],
    ["Conditions de la loi de mensualisation","1 an d'ancienneté, à partir du 8e jour"],
    ["Complément employeur, 1 à 5 ans d'ancienneté","30 jours à 90 %, puis 30 jours à 66 %"],
    ["Congés maladie des fonctionnaires","CMO, CLM, CLD"],
    ["CMO : salaire maintenu en totalité","3 premiers mois, puis moitié pendant 9 mois"]
  ],
  qcm: [
    {q:"Quelle est la durée maximale d'une incapacité temporaire de travail ?", o:["3 ans","1 an","6 mois","5 ans"], e:"L'incapacité temporaire de travail dure au maximum 3 ans."},
    {q:"Que signifie ITT ?", o:["Incapacité temporaire totale","Invalidité totale et temporaire","Indemnité de travail temporaire","Incapacité de travail traitée"], e:"ITT : taux de 100 %, l'arrêt de travail est total."},
    {q:"Comment appelle-t-on une incapacité temporaire dont le taux est compris entre 1 et 99 % ?", o:["L'ITP, incapacité temporaire partielle","L'ITT, incapacité temporaire totale","L'IPP, invalidité permanente partielle","La PTIA"], e:"Entre 1 et 99 %, l'arrêt est partiel : ITP."},
    {q:"Combien de jours de carence le régime de base applique-t-il en cas d'arrêt de travail pour maladie, hors régime local ?", o:["3 jours","7 jours","1 jour","Aucun"], e:"Rien n'est versé les 3 premiers jours. Le régime local n'a pas de jour de carence."},
    {q:"Combien de jours de carence s'appliquent à un assuré du régime local d'Alsace-Moselle en arrêt maladie ?", o:["Aucun","3 jours","7 jours","1 jour"], e:"Le régime local ne prévoit pas de jour de carence."},
    {q:"Quel montant le régime de base verse-t-il pendant un arrêt de travail ?", o:["50 % du salaire journalier de base","100 % du salaire","66 % du salaire brut","90 % du salaire brut"], e:"Indemnité de 50 % du salaire journalier, dans la limite d'un salaire plafonné à 1,4 SMIC."},
    {q:"Dans quelle limite le salaire est-il pris en compte pour calculer les indemnités journalières du régime de base ?", o:["1,4 SMIC mensuel, soit 2 613 € au 01/04/2026","Le plafond mensuel de la Sécurité sociale","2 SMIC mensuels","Aucune limite"], e:"Le salaire retenu est plafonné à 1,4 SMIC."},
    {q:"Quelles sont les deux conditions pour bénéficier du complément employeur de la loi de mensualisation ?", o:["Un an d'ancienneté, et le versement commence à partir du 8e jour d'arrêt","Six mois d'ancienneté, dès le 1er jour","Cinq ans d'ancienneté, dès le 4e jour","Aucune condition"], e:"Un an d'ancienneté minimum, et un complément versé à partir du 8e jour d'arrêt."},
    {q:"La loi de mensualisation s'applique-t-elle de la même façon à un accident du travail qu'à une maladie ?", o:["Non, le texte du cours exclut l'accident du travail de cette règle du 8e jour","Oui, exactement de la même façon","Elle ne concerne que les accidents du travail","Elle ne concerne que les fonctionnaires"], e:"La règle du 8e jour vise la maladie ou l'accident, sauf accident du travail."},
    {q:"Un salarié avec 3 ans d'ancienneté est en arrêt maladie. Que prévoit la loi de mensualisation ?", o:["30 jours à 90 % du salaire brut, puis 30 jours à 66 %","60 jours à 100 %","90 jours à 90 %, puis 90 jours à 66 %","Rien, il faut 5 ans d'ancienneté"], e:"De 1 à 5 ans d'ancienneté : 30 jours à 90 % puis 30 jours à 66 %."},
    {q:"Un salarié avec 12 ans d'ancienneté est en arrêt maladie. Combien de jours l'employeur maintient-il 90 % de son salaire brut ?", o:["50 jours","30 jours","40 jours","90 jours"], e:"11 à 15 ans : 50 jours à 90 %, puis 50 jours à 66 %."},
    {q:"Quels sont les trois types de congés maladie des fonctionnaires ?", o:["Le CMO, le CLM et le CLD","L'ITT, l'ITP et la PTIA","L'IPP, l'IPT et la PTIA","Le CDD, le CDI et le CMO"], e:"Congé maladie ordinaire, congé longue maladie, congé longue durée."},
    {q:"Pendant combien de temps le congé maladie ordinaire (CMO) d'un fonctionnaire maintient-il son salaire en totalité ?", o:["Les 3 premiers mois","Les 6 premiers mois","Le premier mois","Pendant toute la durée du congé"], e:"Salaire total pendant 3 mois, puis traitement réduit de moitié pendant 9 mois au maximum."},
    {q:"Que devient la rémunération d'un fonctionnaire en congé maladie ordinaire au-delà de 3 mois ?", o:["Elle est réduite de moitié, pendant 9 mois au maximum","Elle est supprimée","Elle reste à 100 %","Elle passe à 66 %"], e:"Le traitement indiciaire est réduit de moitié, pendant 9 mois maximum."}
  ]
};

CONTENU.f3 = {
  essentiel: [
    "L'invalidité est une inaptitude partielle ou totale à caractère PERMANENT, reconnue après consolidation.",
    "IPP (invalidité permanente partielle) : taux de 33 à 65 %. IPT (invalidité permanente totale) : 66 à 99,9 %.",
    "PTIA (perte totale et irréversible d'autonomie) : invalidité à 100 %, besoin d'une tierce personne pour les gestes de la vie courante.",
    "Le régime de base verse une pension calculée sur le revenu annuel moyen des 10 meilleures années.",
    "Trois catégories de pension : 30 %, 50 %, ou 50 % + majoration pour tierce personne."
  ],
  sections: [
    {t:"Incapacité ou invalidité ?", h:`
      <p>À la suite de son arrêt, et après <b>consolidation</b>, le salarié peut être déclaré invalide. L'invalidité est constatée par un médecin, qui détermine un taux.</p>
      <table><tr><th>Incapacité</th><th>Invalidité</th></tr>
      <tr><td>Perte d'aptitude temporaire</td><td>Inaptitude partielle ou totale, à caractère PERMANENT</td></tr></table>`},
    {t:"Les trois niveaux d'invalidité", h:`
      <table><tr><th>Sigle</th><th>Nom</th><th>Taux</th></tr>
      <tr><td>IPP</td><td>Invalidité permanente partielle</td><td>33 à 65 %</td></tr>
      <tr><td>IPT</td><td>Invalidité permanente totale</td><td>66 à 99,9 %</td></tr>
      <tr><td>PTIA</td><td>Perte totale et irréversible d'autonomie</td><td>100 %</td></tr></table>
      <p>La <b>PTIA</b> correspond à une incapacité définitive d'exercer une activité, avec besoin de l'assistance d'une tierce personne pour les gestes de la vie courante.</p>`},
    {t:"La pension d'invalidité du régime de base", h:`
      <p>Le régime de base prend en compte le <b>revenu annuel moyen des 10 meilleures années</b> d'activité. Le montant dépend de la catégorie attribuée par le médecin conseil de la caisse d'assurance maladie. En cas de ressources insuffisantes, une allocation supplémentaire peut être versée.</p>
      <table><tr><th>Catégorie</th><th>Calcul</th><th>Minimum mensuel</th><th>Maximum mensuel</th></tr>
      <tr><td>1re</td><td>30 %</td><td>338,31 €</td><td>1 201,50 €</td></tr>
      <tr><td>2e</td><td>50 %</td><td>338,31 €</td><td>2 002,50 €</td></tr>
      <tr><td>3e</td><td>50 % + majoration pour tierce personne</td><td>338,31 € + 1 298,44 €</td><td>2 002,50 € + 1 298,44 €</td></tr></table>
      <p class="note">Montants au 1er janvier 2026 pour un salarié.</p>`}
  ],
  chiffres: [
    ["Caractère de l'invalidité","Permanent (incapacité = temporaire)"],
    ["IPP","33 à 65 %"],
    ["IPT","66 à 99,9 %"],
    ["PTIA","100 %, besoin d'une tierce personne"],
    ["Base de calcul de la pension","Revenu moyen des 10 meilleures années"],
    ["Pension de 1re catégorie","30 %, maximum 1 201,50 € par mois"],
    ["Pension de 2e catégorie","50 %, maximum 2 002,50 € par mois"],
    ["Pension de 3e catégorie","50 % + majoration tierce personne de 1 298,44 €"],
    ["Pension minimum","338,31 € par mois (2026)"]
  ],
  qcm: [
    {q:"Quelle est la différence entre l'incapacité et l'invalidité ?", o:["L'incapacité est temporaire, l'invalidité est permanente","L'incapacité est permanente, l'invalidité est temporaire","Il n'y a aucune différence","L'invalidité ne concerne que les accidents du travail"], e:"L'invalidité est une inaptitude partielle ou totale à caractère permanent, reconnue après consolidation."},
    {q:"À quel moment un salarié peut-il être déclaré invalide ?", o:["Après consolidation de son état, à la suite de son arrêt","Dès le premier jour d'arrêt","Au bout de 3 jours de carence","Seulement à la retraite"], e:"L'invalidité est reconnue après consolidation, par un médecin qui fixe un taux."},
    {q:"Quel taux d'invalidité correspond à une invalidité permanente partielle (IPP) ?", o:["Entre 33 et 65 %","Entre 66 et 99,9 %","100 %","Entre 1 et 32 %"], e:"IPP : 33 à 65 %. IPT : 66 à 99,9 %."},
    {q:"Quel taux d'invalidité correspond à une invalidité permanente totale (IPT) ?", o:["Entre 66 et 99,9 %","Entre 33 et 65 %","100 %","Au-delà de 50 %"], e:"Entre 66 et 99,9 %, l'invalidité est considérée comme totale."},
    {q:"Que signifie PTIA ?", o:["Perte totale et irréversible d'autonomie","Pension temporaire d'invalidité acquise","Prévoyance totale individuelle et assurée","Prise en charge totale de l'incapacité"], e:"Incapacité définitive d'exercer une activité et besoin d'une tierce personne : invalidité à 100 %."},
    {q:"Quelle situation caractérise une perte totale et irréversible d'autonomie (PTIA) ?", o:["L'incapacité définitive de travailler et le besoin d'une tierce personne pour les gestes de la vie courante","Un arrêt de travail de plus de 3 ans","Une invalidité de 50 %","Un accident du travail sans séquelle"], e:"La PTIA est considérée comme une invalidité à 100 %."},
    {q:"Sur quelle base le régime obligatoire calcule-t-il une pension d'invalidité ?", o:["Le revenu annuel moyen des 10 meilleures années d'activité","Le dernier salaire mensuel","Le salaire des 3 dernières années","Le plafond mensuel de la Sécurité sociale"], e:"Revenu annuel moyen des 10 meilleures années."},
    {q:"Qui attribue la catégorie de pension d'invalidité ?", o:["Le médecin conseil de la caisse d'assurance maladie","Le médecin traitant","L'employeur","L'assureur de prévoyance"], e:"Le montant dépend de la catégorie attribuée par le médecin conseil."},
    {q:"Quel pourcentage du revenu moyen la pension d'invalidité de 1re catégorie représente-t-elle ?", o:["30 %","50 %","66 %","100 %"], e:"1re catégorie : 30 %, au maximum 1 201,50 € par mois en 2026."},
    {q:"Qu'est-ce qui distingue la pension d'invalidité de 3e catégorie de celle de 2e catégorie ?", o:["Une majoration pour tierce personne s'ajoute aux 50 %","Elle est calculée à 100 % du revenu","Elle n'a pas de maximum","Elle est versée par l'employeur"], e:"3e catégorie : 50 % + majoration pour tierce personne (1 298,44 € en 2026)."},
    {q:"Quel est le montant maximum mensuel d'une pension d'invalidité de 2e catégorie en 2026 ?", o:["2 002,50 €","1 201,50 €","338,31 €","4 005 €"], e:"2e catégorie : 50 %, plafonnée à 2 002,50 € par mois."},
    {q:"Que peut obtenir un invalide dont les ressources sont insuffisantes ?", o:["Une allocation supplémentaire","Un capital décès","Le doublement de sa pension","Rien de plus"], e:"En cas de ressources insuffisantes, une allocation supplémentaire peut être allouée."}
  ]
};

CONTENU.f4 = {
  essentiel: [
    "Au décès d'un salarié, ses personnes à charge ou sa famille peuvent, sous conditions, recevoir un capital décès.",
    "Ce capital n'est pas versé automatiquement : il faut le demander.",
    "Délai : 1 mois pour le bénéficiaire prioritaire, 2 ans pour le bénéficiaire non prioritaire.",
    "Montant forfaitaire, revalorisé chaque année par décret : 4 006 € au 01/04/2026.",
    "Pour un salarié du secteur public, le capital est égal à sa dernière rémunération annuelle brute."
  ],
  sections: [
    {t:"Le capital décès", h:`
      <p>Lorsqu'un salarié décède, les personnes à sa charge au jour du décès, ou sa famille, peuvent sous certaines conditions bénéficier d'un <b>capital décès</b>.</p>
      <ul><li>Il n'est <b>pas attribué automatiquement</b> : une demande est nécessaire.</li>
      <li>Délai de demande : <b>1 mois</b> pour le bénéficiaire prioritaire, <b>2 ans</b> pour le bénéficiaire non prioritaire.</li></ul>`},
    {t:"Le montant", h:`
      <table><tr><th>Statut</th><th>Capital décès</th></tr>
      <tr><td>Salarié du privé</td><td>Forfait de 4 006 € au 01/04/2026, revalorisé chaque année par décret</td></tr>
      <tr><td>Salarié du secteur public</td><td>Sa dernière rémunération annuelle brute</td></tr></table>
      <p class="note">4 006 € : c'est peu face aux charges d'un foyer. D'où l'intérêt d'une prévoyance décès.</p>`}
  ],
  chiffres: [
    ["Capital décès du régime de base (privé)","4 006 € au 01/04/2026"],
    ["Capital décès d'un agent du secteur public","Dernière rémunération annuelle brute"],
    ["Délai pour le bénéficiaire prioritaire","1 mois"],
    ["Délai pour le bénéficiaire non prioritaire","2 ans"],
    ["Revalorisation du capital","Chaque année, par décret"]
  ],
  qcm: [
    {q:"Le capital décès du régime de base est-il versé automatiquement à la famille ?", o:["Non, il faut en faire la demande","Oui, dès la déclaration du décès","Oui, par l'employeur","Seulement si le défunt avait une prévoyance"], e:"Le capital décès n'est pas attribué ni versé de façon automatique."},
    {q:"De quel délai dispose le bénéficiaire prioritaire pour demander le capital décès ?", o:["1 mois","2 ans","6 mois","1 an"], e:"1 mois pour le bénéficiaire prioritaire, 2 ans pour le non prioritaire."},
    {q:"De quel délai dispose un bénéficiaire non prioritaire pour demander le capital décès ?", o:["2 ans","1 mois","3 mois","5 ans"], e:"Le bénéficiaire non prioritaire a 2 ans."},
    {q:"Quel est le montant du capital décès versé par le régime de base pour un salarié du privé au 01/04/2026 ?", o:["4 006 €","4 005 €","11 000 €","1 an de salaire"], e:"Forfait de 4 006 €, revalorisé chaque année par décret."},
    {q:"Comment est calculé le capital décès d'un salarié du secteur public ?", o:["Il est égal à sa dernière rémunération annuelle brute","C'est le même forfait que dans le privé","Il est égal à 3 mois de salaire","Il n'y en a pas"], e:"Pour le secteur public, le capital est égal à la dernière rémunération annuelle brute."},
    {q:"Qui peut bénéficier du capital décès d'un salarié ?", o:["Les personnes à sa charge au jour du décès ou sa famille, sous conditions","Uniquement son employeur","Uniquement ses enfants majeurs","N'importe quelle personne désignée"], e:"Les personnes à charge au jour du décès ou la famille, sous certaines conditions."},
    {q:"Comment évolue le montant du capital décès du régime de base ?", o:["Il est revalorisé chaque année par décret","Il est fixe depuis sa création","Il dépend du nombre d'enfants","Il est fixé par l'employeur"], e:"Le montant est forfaitaire et revalorisé chaque année par décret."}
  ]
};

CONTENU.f5 = {
  essentiel: [
    "La prévoyance s'aborde par la découverte, avec le visuel commercial « Vous protéger, vous et votre famille ».",
    "Questions clés : comment êtes-vous protégés en cas d'accident ? Comment feriez-vous en cas d'arrêt, d'invalidité, de décès ?",
    "Faire chiffrer les conséquences financières et ce qui est déjà en place.",
    "Vérifier si le client connaît les indemnisations de son régime social, puis le budget qu'il veut consacrer à sa famille.",
    "Trois offres : la Garantie des accidents de la vie privée, Groupama Sécurité et Groupama Sérénité Obsèques."
  ],
  sections: [
    {t:"Les questions de découverte", h:`
      <ul><li>« Comment vos enfants, vous-même, êtes-vous protégés en cas d'accident ? »</li>
      <li>« Comment feriez-vous en cas d'arrêt de travail, d'invalidité, de décès ? »</li>
      <li>« Quelles seraient pour vous les conséquences financières en cas de décès, d'arrêt de travail, d'invalidité ? »</li>
      <li>« Qu'avez-vous déjà mis en place pour protéger vos proches, vous ? »</li>
      <li>« Connaissez-vous les indemnisations versées par votre régime social en cas de décès, d'arrêt de travail, d'invalidité ? »</li>
      <li>« Quelle somme seriez-vous prêt à consacrer à la protection de votre famille ? »</li></ul>
      <p class="note">Le support : le visuel commercial « Vous protéger, vous et votre famille », qui demande « Qu'avez-vous prévu ? ».</p>`},
    {t:"Les trois offres", h:`
      <table><tr><th>Offre</th><th>En bref</th></tr>
      <tr><td>Garantie des accidents de la vie privée</td><td>Contrat d'indemnisation des accidents de la vie</td></tr>
      <tr><td>Groupama Sécurité</td><td>Contrat d'assurance de groupe en cas de décès, à adhésion facultative</td></tr>
      <tr><td>Groupama Sérénité Obsèques</td><td>Prévoyance obsèques</td></tr></table>
      <p class="note">Rappel : depuis 2021, un frontalier suisse soigné en France après un accident non professionnel relève de la législation française. Une garantie des accidents de la vie prend alors tout son sens.</p>`}
  ],
  chiffres: [
    ["Nombre d'offres de prévoyance présentées","3"],
    ["Contrat d'indemnisation des accidents de la vie","Garantie des accidents de la vie privée"],
    ["Assurance décès de groupe à adhésion facultative","Groupama Sécurité"],
    ["Prévoyance obsèques","Groupama Sérénité Obsèques"],
    ["Visuel commercial de la prévoyance","« Vous protéger, vous et votre famille »"]
  ],
  qcm: [
    {q:"Quelles sont les trois offres de prévoyance présentées en formation ?", o:["La Garantie des accidents de la vie privée, Groupama Sécurité et Groupama Sérénité Obsèques","La complémentaire santé, l'assurance auto et l'habitation","L'assurance vie, le PER et le livret A","Le capital décès, la pension d'invalidité et les indemnités journalières"], e:"Trois offres pour proposer des solutions adaptées aux besoins des clients."},
    {q:"Quelle offre est un contrat d'assurance de groupe en cas de décès à adhésion facultative ?", o:["Groupama Sécurité","La Garantie des accidents de la vie privée","Groupama Sérénité Obsèques","La complémentaire santé"], e:"Groupama Sécurité est une assurance décès de groupe, à adhésion facultative."},
    {q:"Quelle offre indemnise les accidents de la vie privée ?", o:["La Garantie des accidents de la vie privée","Groupama Sécurité","Groupama Sérénité Obsèques","L'assistance santé"], e:"C'est un contrat d'indemnisation des accidents de la vie."},
    {q:"Quelle offre couvre les frais liés aux obsèques ?", o:["Groupama Sérénité Obsèques","Groupama Sécurité","La Garantie des accidents de la vie privée","La garantie hospitalisation"], e:"Groupama Sérénité Obsèques est la prévoyance obsèques."},
    {q:"Laquelle de ces questions sert à aborder la prévoyance en découverte ?", o:["Comment feriez-vous en cas d'arrêt de travail, d'invalidité, de décès ?","Quelle est la puissance de votre véhicule ?","Avez-vous une piscine ?","Préférez-vous un prélèvement mensuel ?"], e:"Il s'agit de faire réfléchir le client aux conséquences d'un aléa sur son foyer."},
    {q:"Pourquoi demander au client s'il connaît les indemnisations de son régime social en cas d'arrêt, d'invalidité ou de décès ?", o:["Pour lui faire prendre conscience que la couverture de base est insuffisante","Pour remplir son dossier médical","Pour calculer sa cotisation santé","Ce n'est pas utile"], e:"Beaucoup surestiment ce que verse le régime social : la question révèle le besoin."},
    {q:"Quelle question permet de cadrer le budget du client en prévoyance ?", o:["Quelle somme seriez-vous prêt à consacrer à la protection de votre famille ?","Combien gagnez-vous exactement ?","Combien coûte votre voiture ?","Quel est votre taux d'épargne ?"], e:"C'est la dernière question de la série, une fois le besoin révélé."},
    {q:"Quel est le titre du visuel commercial utilisé pour aborder la prévoyance ?", o:["« Vous protéger, vous et votre famille »","« Votre santé, notre priorité »","« Bien assurer votre maison »","« Préparer votre retraite »"], e:"Le visuel pose la question : « Qu'avez-vous prévu ? »."}
  ]
};
