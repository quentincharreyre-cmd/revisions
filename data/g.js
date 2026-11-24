/* Partie G – Les offres de prévoyance : GAV, temporaire décès, obsèques, téléassistance.
   Convention : dans chaque question, la PREMIÈRE proposition est la bonne ; l'appli mélange à l'affichage.
   Chaque énoncé doit se comprendre seul (les questions sont tirées au hasard) : jamais « Et… », « Même… » ni phrase à compléter. */
window.CONTENU = window.CONTENU || {};

CONTENU.g1 = {
  essentiel: [
    "Un accident est un événement soudain, imprévu et dû à une cause extérieure : les 3 conditions sont cumulatives.",
    "Environ 11 millions d'accidents de la vie courante par an et 20 000 décès, soit 6 fois plus que sur la route. 75 % ont lieu à la maison.",
    "Dans 80 % des cas, la victime se blesse seule et n'a aucun recours. Les régimes obligatoires paient les soins, pas les séquelles.",
    "La GAV indemnise l'invalidité permanente et le décès dus à un accident de la vie privée. Trois piliers : indemnisation, assistance, protection juridique.",
    "Accidents couverts : domestiques, sports et loisirs, médicaux, agression ou attentat, catastrophe naturelle ou technologique, circulation à l'étranger. Pas la circulation automobile en France."
  ],
  sections: [
    {t:"Un risque sous-estimé", h:`
      <ul><li>Environ <b>11 millions</b> d'accidents de la vie courante par an ; <b>11 %</b> laissent une séquelle.</li>
      <li>Dans <b>80 %</b> des cas, la victime se blesse seule : pas de tiers responsable, donc pas de recours.</li>
      <li><b>20 000 décès</b> par an, soit 55 par jour ou 2 par heure : près de <b>6 fois plus</b> que les accidents de la route.</li>
      <li><b>75 %</b> des accidents ont lieu à la maison. Les personnes âgées et les enfants sont les plus touchés.</li>
      <li>Les chutes sont la 1re cause de mortalité (9 400 décès par an). Les accidents de la vie privée représentent 12 % des hospitalisations, 10 % des dépenses de santé et la 3e cause de mortalité.</li>
      <li>Sports et loisirs : 1,5 million d'accidents par an.</li></ul>
      <p class="note">Sans GAV, on n'est pas couvert en cas d'accident pendant 60 % de son temps en moyenne. Sur le marché, environ 28 % des particuliers ont une GAV.</p>`},
    {t:"La définition de l'accident", h:`
      <table><tr><th>Condition</th><th>Exemple</th></tr>
      <tr><td>Soudain</td><td>L'événement se produit d'un coup</td></tr>
      <tr><td>Imprévu</td><td>Il n'était pas attendu</td></tr>
      <tr><td>Dû à une cause extérieure</td><td>Une chute, un choc, une brûlure… et non une maladie</td></tr></table>
      <p class="note">Les 3 conditions sont cumulatives.</p>`},
    {t:"Ce que versent les régimes obligatoires", h:`
      <p>Ils prennent en charge les soins, l'hospitalisation et une partie de la perte de salaire. <b>Les autres séquelles ne sont pas indemnisées.</b></p>
      <table><tr><th>Pension d'invalidité</th><th>Situation</th></tr>
      <tr><td>1re catégorie</td><td>Capable de travailler, mais capacité réduite d'au moins deux tiers (66 %)</td></tr>
      <tr><td>2e catégorie</td><td>Ne peut plus travailler, mais garde une autonomie</td></tr>
      <tr><td>3e catégorie</td><td>Ne peut plus travailler et a besoin d'une tierce personne</td></tr></table>
      <p>Pas de pension en dessous de 66 %. Le classement n'est pas définitif : on peut passer de la 2e à la 1re catégorie. C'est le médecin-conseil de la CPAM ou de la MSA qui fixe la catégorie.</p>
      <p><b>En cas de décès</b> : environ 4 000 € pour un salarié du privé ; la dernière rémunération brute annuelle pour un salarié du public ; <b>rien pour un retraité</b>, du privé comme du public.</p>
      <p class="verif">À vérifier : selon les supports, le capital décès d'un salarié du privé est donné à 3 910 €, 4 006 € ou 4 009 € (revalorisé chaque année).</p>`},
    {t:"Quel taux pour quelle séquelle ?", h:`
      <table><tr><th>Séquelle</th><th>Taux</th></tr>
      <tr><td>Perte d'un doigt</td><td>5 %</td></tr>
      <tr><td>Perte de la vision d'un œil</td><td>20 à 25 %</td></tr>
      <tr><td>Perte d'un genou (prothèse)</td><td>20 à 25 %</td></tr>
      <tr><td>Perte d'un pied</td><td>30 %</td></tr>
      <tr><td>Perte de la main dominante</td><td>40 à 50 %</td></tr>
      <tr><td>Perte du bras dominant</td><td>65 %</td></tr>
      <tr><td>Tétraplégie</td><td>95 %</td></tr></table>`},
    {t:"L'objet du contrat", h:`
      <p>La GAV couvre les accidents de la vie privée (bricolage, cuisine, jardinage, sport, loisirs…) en prenant en charge leurs conséquences, <b>invalidité permanente ou décès</b>, par de l'indemnisation, de l'assistance et un accompagnement juridique.</p>
      <ul><li>Accidents domestiques ; sports et loisirs ; accidents médicaux (par exemple une infection nosocomiale) ;</li>
      <li>agression ou attentat ; catastrophe naturelle ou technologique ;</li>
      <li>circulation automobile <b>à l'étranger</b>, comme piéton, passager ou cycliste ;</li>
      <li>sports et activités à risque : en option.</li></ul>
      <p class="note">Exclu : les accidents de la circulation automobile en France, couverts par l'assurance auto. Les accidents de la vie professionnelle ne sont couverts qu'en option.</p>`}
  ],
  chiffres: [
    ["Les 3 conditions d'un accident","Soudain, imprévu, cause extérieure"],
    ["Accidents de la vie courante par an","Environ 11 millions"],
    ["Décès par an dus aux accidents de la vie privée","20 000, soit 6 fois plus que la route"],
    ["Part des accidents à la maison","75 %"],
    ["Victimes qui se blessent seules","80 %"],
    ["Pension d'invalidité 1re catégorie","Capacité réduite d'au moins 66 %"],
    ["Capital décès versé par l'État à un retraité","0 €"],
    ["Taux pour la perte d'un doigt","5 %"],
    ["Taux pour une tétraplégie","95 %"],
    ["Les 3 piliers de la GAV","Indemnisation, assistance, protection juridique"]
  ],
  qcm: [
    {q:"Quelles sont les trois conditions cumulatives qui définissent un accident ?", o:["Soudain, imprévu et dû à une cause extérieure","Grave, coûteux et soudain","Imprévu, déclaré et constaté par un médecin","Survenu à domicile, imprévu et involontaire"], e:"Les trois conditions sont cumulatives."},
    {q:"Combien d'accidents de la vie courante se produisent environ chaque année en France ?", o:["11 millions","1 million","500 000","50 millions"], e:"Environ 11 millions par an, dont 11 % laissent une séquelle."},
    {q:"Combien de décès par an sont dus aux accidents de la vie privée ?", o:["Environ 20 000","Environ 3 000","Environ 100 000","Environ 500"], e:"20 000 décès par an, soit environ 2 par heure."},
    {q:"Comparés aux accidents de la route, les accidents de la vie privée font combien de morts ?", o:["Près de 6 fois plus","Deux fois moins","Autant","10 fois moins"], e:"Près de 6 fois plus que les accidents de la route."},
    {q:"Où se produisent 75 % des accidents de la vie courante ?", o:["À la maison","Sur la route","Au travail","Pendant le sport"], e:"75 % ont lieu au domicile."},
    {q:"Pourquoi la victime d'un accident de la vie privée n'a-t-elle souvent aucun recours ?", o:["Parce que dans 80 % des cas elle se blesse seule, sans tiers responsable","Parce que la Sécurité sociale refuse de payer","Parce que l'accident n'est jamais déclaré","Parce que son assurance habitation l'exclut toujours"], e:"Sans tiers responsable, il n'y a personne contre qui se retourner."},
    {q:"Quelle est la première cause de mortalité parmi les accidents de la vie privée ?", o:["Les chutes","Les noyades","Les incendies","Les intoxications"], e:"Environ 9 400 décès par an sont dus aux chutes."},
    {q:"Que ne prennent PAS en charge les régimes obligatoires après un accident de la vie privée ?", o:["Les séquelles : préjudices, aménagements, tierce personne…","Les frais de soins","L'hospitalisation","Une partie de la perte de salaire"], e:"La GAV indemnise justement les conséquences que les régimes ne couvrent pas."},
    {q:"À partir de quelle réduction de capacité de travail la Sécurité sociale verse-t-elle une pension d'invalidité ?", o:["Au moins deux tiers, soit 66 %","33 %","50 %","Dès 10 %"], e:"En dessous de 66 %, il n'y a pas de pension d'invalidité."},
    {q:"Quelle catégorie d'invalidité correspond à une personne qui ne peut plus travailler et a besoin d'une tierce personne ?", o:["La 3e catégorie","La 1re catégorie","La 2e catégorie","L'ITP"], e:"3e catégorie : incapacité de travailler et besoin d'aide pour les actes de la vie quotidienne."},
    {q:"Quel capital décès l'État verse-t-il à la famille d'un retraité ?", o:["Aucun","Environ 4 000 €","Une année de pension","10 000 €"], e:"Les retraités, du privé comme du public, n'ont aucun capital décès."},
    {q:"Quel taux d'invalidité correspond environ à la perte d'un pied ?", o:["30 %","5 %","65 %","95 %"], e:"Barème indicatif : pied 30 %, doigt 5 %, bras dominant 65 %, tétraplégie 95 %."},
    {q:"Quels sont les trois piliers de la GAV ?", o:["Indemnisation, assistance et protection juridique","Soins, hospitalisation et pharmacie","Épargne, retraite et décès","Responsabilité civile, vol et incendie"], e:"La GAV indemnise, assiste et accompagne juridiquement l'assuré."},
    {q:"Lequel de ces accidents n'est PAS couvert par la GAV de base ?", o:["Un accident de voiture en France","Une chute dans l'escalier de la maison","Une infection contractée à l'hôpital","Une agression dans la rue"], e:"La circulation automobile en France relève de l'assurance auto ; seule la circulation à l'étranger est couverte."},
    {q:"Un assuré est renversé par une voiture à l'étranger alors qu'il est piéton. La GAV intervient-elle ?", o:["Oui, la circulation automobile à l'étranger comme piéton, passager ou cycliste est couverte","Non, la circulation n'est jamais couverte","Seulement s'il conduisait","Seulement dans l'Union européenne"], e:"La GAV couvre les accidents de la circulation automobile à l'étranger."}
  ]
};

CONTENU.g2 = {
  essentiel: [
    "Principe indemnitaire : on répare le préjudice réellement subi, selon la situation familiale et professionnelle, après consolidation.",
    "Trois seuils d'intervention : 1 %, 10 % ou 30 % d'AIPP. Le seuil de 1 % est à préconiser.",
    "De 1 à 4 % : forfait de 300, 600, 800 ou 1 000 €. À partir de 5 % : indemnisation au réel, jusqu'à 2 000 000 €.",
    "Souscription jusqu'à 74 ans révolus, garantie viagère, sans questionnaire médical. Formules Solo, Duo, Famille, Grands-parents.",
    "Seuil 1 % : 16,23 € par mois en Solo, 28,32 € en Duo, 31,29 € en Famille ou Grands-parents, soit 0,50 € par jour seul et 1 € par jour en famille."
  ],
  sections: [
    {t:"Deux principes d'indemnisation", h:`
      <table><tr><th>Principe indemnitaire</th><th>Principe forfaitaire</th></tr>
      <tr><td>L'indemnité est fixée selon le préjudice réellement subi. On ne peut pas toucher plus que la réparation du préjudice. Un recours contre un tiers est possible.</td><td>Versement pur et simple du montant prévu au contrat</td></tr></table>
      <p class="note">La GAV est indemnitaire : souscrire deux GAV revient à payer deux cotisations pour une seule indemnisation, les assureurs se partageant le sinistre.</p>`},
    {t:"Ce qui est indemnisé", h:`
      <p><b>En cas d'invalidité permanente</b> (après consolidation) :</p>
      <ul><li>la perte de revenus liée à un changement de métier ou à l'impossibilité de reprendre son activité, et l'incidence professionnelle (l'arrêt de travail n'est pas couvert) ;</li>
      <li>les frais d'aménagement du domicile ou du véhicule ;</li>
      <li>les souffrances endurées, le préjudice d'agrément, le préjudice esthétique ;</li>
      <li>l'assistance permanente d'une tierce personne.</li></ul>
      <p><b>En cas de décès</b>, la famille reçoit : les frais liés au décès, la perte de revenus du conjoint et des enfants à charge, les frais des proches pour assister aux obsèques, le préjudice d'affection.</p>
      <p class="note">Les souffrances et les préjudices esthétiques sont cotés sur une échelle de 1 (très léger) à 7 (très important).</p>`},
    {t:"Le seuil d'intervention", h:`
      <p>Le seuil d'intervention est le pourcentage d'<b>AIPP</b> (atteinte permanente à l'intégrité physique et/ou psychique) à partir duquel l'assuré est indemnisé. Il est choisi à la souscription : <b>1 %, 10 % ou 30 %</b>. Le seuil de 1 % a remplacé celui de 5 % en juin 2024.</p>
      <table><tr><th>Taux d'AIPP</th><th>Indemnisation (seuil 1 %)</th></tr>
      <tr><td>1 %</td><td>300 €</td></tr><tr><td>2 %</td><td>600 €</td></tr>
      <tr><td>3 %</td><td>800 €</td></tr><tr><td>4 %</td><td>1 000 €</td></tr>
      <tr><td>5 % et plus</td><td>Au réel, plafond 2 000 000 €</td></tr></table>
      <p>L'indemnisation intervient dans les <b>5 mois</b> suivant la consolidation, et le paiement <b>15 jours</b> après l'acceptation de l'offre. Si le seuil sera atteint mais que l'état n'est pas consolidé, une avance est versée dans le mois qui suit le rapport d'expertise.</p>`},
    {t:"L'assistance", h:`
      <p>Gérée par l'assisteur, joignable 24 h/24 et 7 j/7, directement ou par l'appli mobile.</p>
      <ul><li><b>À domicile</b> après un accident garanti : garde-malade ou aide-ménagère jusqu'à 20 heures une fois par an et par bénéficiaire ; portage de repas, livraison de médicaments, garde des enfants ; téléassistance pendant 1 mois maximum, 2 fois par an.</li>
      <li><b>En déplacement</b> (séjour de moins de 90 jours) : rapatriement, accident de ski, recherches en mer ou en montagne, transport des bagages et animaux, avance de fonds de <b>2 300 €</b> en cas de vol ou perte des papiers ou moyens de paiement, venue d'un proche si hospitalisation de plus de 10 jours à l'étranger.</li>
      <li><b>Enfants scolarisés</b> : en cas de harcèlement scolaire ou de cyberharcèlement, 3 consultations psychologiques par an ; si un accident entraîne plus de 15 jours d'absence scolaire, soutien pédagogique à domicile.</li></ul>`},
    {t:"La protection juridique", h:`
      <p>Elle prend en charge les litiges qui opposent l'assuré à un tiers et qui sont liés à un accident corporel, <b>garanti ou non par le contrat</b>, à l'amiable ou devant le juge. Exemples : un licenciement abusif après l'accident, la contestation d'une rente, des malfaçons dans l'aménagement du logement, une mauvaise prestation d'aide à domicile.</p>
      <p>Le litige doit être déclaré avant toute démarche, dans les <b>30 jours ouvrés</b>. C'est un vrai atout face à la concurrence.</p>`},
    {t:"Formules, âge et territorialité", h:`
      <table><tr><th>Formule</th><th>Assurés</th></tr>
      <tr><td>Solo</td><td>Le souscripteur</td></tr>
      <tr><td>Duo</td><td>Le souscripteur et son conjoint (ou concubin, partenaire de PACS) ou son enfant</td></tr>
      <tr><td>Famille</td><td>3 assurés au minimum : souscripteur, conjoint, enfants à charge</td></tr>
      <tr><td>Grands-parents</td><td>1 ou 2 grands-parents ; les petits-enfants de moins de 18 ans sont assurés quand ils leur sont confiés</td></tr></table>
      <p>Souscription jusqu'à <b>74 ans révolus</b> (la veille des 75 ans) ; garantie <b>viagère</b> tant que la personne reste assurée.</p>
      <p><b>Territorialité</b> : sans limite de séjour en France, DROM-COM, Union européenne et pays assimilés (Suisse, Norvège, Monaco…) ; séjours de moins de 3 mois dans le reste du monde, 12 mois pour un enfant à charge qui fait ses études à l'étranger.</p>`},
    {t:"Tarifs et sports à risque", h:`
      <table><tr><th>Seuil 1 %, tarif mensuel 2026</th><th>Montant</th></tr>
      <tr><td>Solo</td><td>16,23 €</td></tr><tr><td>Duo</td><td>28,32 €</td></tr>
      <tr><td>Famille</td><td>31,29 €</td></tr><tr><td>Grands-parents</td><td>31,29 €</td></tr></table>
      <p class="note">Argument : environ 0,50 € par jour pour une personne seule, 1 € par jour pour une famille.</p>
      <p><b>Option sports et activités à risque</b> : majoration de <b>100 %</b>, 3 sports maximum (au-delà, refus). Exemples : plongée avec bouteille ou apnée au-delà de 15 m, sports mécaniques, sports de combat avec coups portés, spéléologie, canyoning, rafting, VTT de descente, montagne en cordée ou au-dessus de 3 500 m, sports aériens. Un baptême ou un essai n'a pas à être déclaré.</p>
      <p><b>Exclus même en option</b> : MMA, base jump, wingsuit, snowkite, speed riding, escalade urbaine, tauromachie. Le sport professionnel est exclu.</p>`},
    {t:"La souscription", h:`
      <ul><li>Contrat IARD : le mode de paiement et la date d'échéance doivent être les mêmes que ceux des autres contrats du client.</li>
      <li>Pas de questionnaire médical. Signature électronique et paiement mensuel à privilégier.</li>
      <li>Éligible aux avantages multi-contrats Or et Argent.</li>
      <li>SMART préconise le seuil de 1 % pour répondre au devoir de conseil.</li>
      <li>Pièces : justificatif d'identité recto verso, IBAN, mandat SEPA signé si pas de signature électronique, mandat de résiliation en cas de reprise d'un contrat concurrent.</li></ul>
      <p class="note">Loi Evin : après 2 ans, le contrat ne peut plus être résilié pour sinistralité élevée ou aggravation du risque.</p>`},
    {t:"Exemples d'indemnisation", h:`
      <table><tr><th>Situation</th><th>Indemnité totale</th></tr>
      <tr><td>Femme de 30 ans, glissade sur une feuille : AIPP 10 %, aide d'une tierce personne 4 h par semaine</td><td>125 864 €</td></tr>
      <tr><td>Homme de 32 ans, décès après une chute de terrasse (préjudices d'affection et économique)</td><td>331 142 €</td></tr>
      <tr><td>Retraité de 63 ans, chute d'un arbre : tétraplégie, AIPP 80 %, tierce personne 16 h par jour</td><td>1 933 885 €</td></tr>
      <tr><td>Homme de 64 ans, chute en bûcheronnant : AIPP 5 %</td><td>8 250 €</td></tr></table>`}
  ],
  chiffres: [
    ["Principe d'indemnisation de la GAV","Indemnitaire : le préjudice réel"],
    ["AIPP","Atteinte permanente à l'intégrité physique et/ou psychique"],
    ["Les 3 seuils d'intervention","1 %, 10 %, 30 %"],
    ["Seuil à préconiser","1 %"],
    ["Forfaits de 1 à 4 % d'AIPP","300 €, 600 €, 800 €, 1 000 €"],
    ["Plafond d'indemnisation","2 000 000 €"],
    ["Aide-ménagère ou garde-malade","20 h par an et par bénéficiaire"],
    ["Avance de fonds en déplacement","2 300 €"],
    ["Âge maximum de souscription","74 ans révolus"],
    ["Tarif Solo, seuil 1 %","16,23 € par mois"],
    ["Tarif Famille, seuil 1 %","31,29 € par mois"],
    ["Majoration sports à risque","100 %, 3 sports maximum"],
    ["Délai de déclaration d'un litige","30 jours ouvrés"]
  ],
  qcm: [
    {q:"Selon quel principe la GAV indemnise-t-elle l'assuré ?", o:["Le principe indemnitaire : le préjudice réellement subi","Le principe forfaitaire : un montant fixe","Le remboursement des cotisations versées","Un pourcentage du salaire"], e:"L'indemnité dépend de la situation familiale et professionnelle et des conséquences après consolidation."},
    {q:"Que signifie AIPP ?", o:["Atteinte permanente à l'intégrité physique et/ou psychique","Assurance individuelle de protection personnelle","Aide immédiate pour préjudice physique","Arrêt d'invalidité professionnelle partielle"], e:"Le seuil d'intervention s'exprime en pourcentage d'AIPP."},
    {q:"Quels sont les trois seuils d'intervention proposés pour la GAV ?", o:["1 %, 10 % et 30 %","5 %, 15 % et 50 %","10 %, 20 % et 30 %","1 %, 5 % et 10 %"], e:"Le seuil de 1 % est celui à préconiser."},
    {q:"Quel seuil d'intervention faut-il préconiser au client pour la GAV ?", o:["1 %","10 %","30 %","5 %"], e:"SMART préconise d'ailleurs le seuil de 1 % pour le devoir de conseil."},
    {q:"Un assuré avec le seuil de 1 % garde une AIPP de 3 % après un accident. Combien reçoit-il ?", o:["800 €","300 €","3 000 €","Rien, le seuil est de 5 %"], e:"Forfaits : 1 % = 300 €, 2 % = 600 €, 3 % = 800 €, 4 % = 1 000 €.", calc:true},
    {q:"À partir de quel taux d'AIPP l'indemnisation de la GAV se fait-elle au réel ?", o:["5 %","1 %","10 %","30 %"], e:"De 1 à 4 %, c'est un forfait ; à partir de 5 %, l'indemnisation est indemnitaire."},
    {q:"Quel est le plafond d'indemnisation de la GAV ?", o:["2 000 000 €","200 000 €","500 000 €","Il n'y a aucun plafond"], e:"Indemnisation au réel jusqu'à 2 millions d'euros."},
    {q:"La GAV indemnise-t-elle l'arrêt de travail ?", o:["Non, elle indemnise les séquelles permanentes après consolidation","Oui, dès le premier jour","Oui, après 90 jours","Seulement pour les salariés"], e:"La perte de revenus prise en compte est celle due à l'incapacité permanente, pas l'arrêt de travail."},
    {q:"Lequel de ces préjudices est indemnisé par la GAV en cas de décès accidentel ?", o:["Le préjudice d'affection des proches","Le prix du véhicule accidenté","Les dettes du défunt","Les cotisations déjà payées"], e:"Frais liés au décès, perte de revenus des proches, frais des proches, préjudice d'affection."},
    {q:"Un client souscrit deux GAV pour être mieux indemnisé. Qu'en est-il ?", o:["Il paie deux cotisations pour une seule indemnisation, partagée entre les assureurs","Il touche deux indemnités","La seconde GAV double le plafond","C'est interdit par la loi"], e:"Le principe indemnitaire interdit de toucher plus que la réparation du préjudice."},
    {q:"Combien d'heures d'aide-ménagère ou de garde-malade l'assistance de la GAV prévoit-elle ?", o:["20 heures, une fois par an et par bénéficiaire","10 heures par mois","6 heures","40 heures par an"], e:"Ces heures se cumulent avec celles prévues par d'autres contrats."},
    {q:"Quel montant l'assistance de la GAV peut-elle avancer en cas de perte des papiers ou moyens de paiement en voyage ?", o:["2 300 €","500 €","11 000 €","4 600 €"], e:"Avance de fonds de 2 300 €."},
    {q:"Que prévoit la GAV pour un enfant victime de harcèlement scolaire ?", o:["Une aide psychologique, 3 consultations par an","Un capital de 1 000 €","Un changement d'école pris en charge","Rien, ce n'est pas un accident"], e:"Aide par téléphone pour les parents et en face à face avec un psychologue pour l'enfant."},
    {q:"Quels litiges la protection juridique de la GAV prend-elle en charge ?", o:["Les litiges liés à un accident corporel, garanti ou non par le contrat","Tous les litiges de la vie quotidienne","Uniquement les litiges avec l'employeur","Les litiges de voisinage"], e:"Par exemple un licenciement abusif après l'accident ou des malfaçons dans l'aménagement du logement."},
    {q:"Jusqu'à quel âge peut-on souscrire une GAV ?", o:["74 ans révolus, soit jusqu'à la veille des 75 ans","65 ans","70 ans","Sans limite d'âge"], e:"La garantie est ensuite viagère."},
    {q:"Quelle formule de GAV couvre le souscripteur et ses petits-enfants de moins de 18 ans quand ils lui sont confiés ?", o:["La formule Grands-parents","La formule Famille","La formule Duo","La formule Solo"], e:"Les petits-enfants mineurs sont automatiquement assurés quand ils sont confiés."},
    {q:"Combien coûte la GAV en formule Solo au seuil de 1 % ?", o:["16,23 € par mois","28,32 € par mois","31,29 € par mois","9,90 € par mois"], e:"Soit environ 0,50 € par jour."},
    {q:"Quel argument de prix utiliser pour la GAV d'une famille ?", o:["Environ 1 € par jour","Environ 5 € par jour","Le prix d'un plein d'essence par semaine","Environ 0,10 € par jour"], e:"31,29 € par mois en formule Famille, soit environ 1 € par jour."},
    {q:"Quelle majoration s'applique à l'option sports et activités à risque de la GAV ?", o:["100 %, pour 3 sports maximum","50 %, sans limite","25 % par sport","Aucune, c'est inclus"], e:"Au-delà de 3 sports à risque, la souscription est refusée."},
    {q:"Lequel de ces sports est exclu de la GAV, même avec l'option ?", o:["Le base jump","La plongée avec bouteille","Le VTT de descente","Le parapente"], e:"Exclus : MMA, base jump, wingsuit, snowkite, speed riding, escalade urbaine, tauromachie."},
    {q:"Un client fait un baptême de parapente une fois. Doit-il le déclarer pour sa GAV ?", o:["Non, un baptême ou un essai n'est pas une pratique régulière","Oui, toujours","Oui, avec une majoration de 50 %","Non, car le parapente est exclu"], e:"Seule une pratique régulière doit être déclarée."},
    {q:"Pourquoi la GAV doit-elle avoir le même mode de paiement et la même échéance que les autres contrats du client ?", o:["Parce que c'est un contrat IARD","Parce qu'elle est liée à la santé","Parce qu'elle n'a pas de questionnaire médical","Ce n'est pas obligatoire"], e:"Comme tout contrat IARD, elle s'aligne sur les autres contrats."},
    {q:"Faut-il remplir un questionnaire médical pour souscrire une GAV ?", o:["Non","Oui, un questionnaire simplifié","Oui, au-delà de 60 ans","Oui, pour la formule Famille"], e:"Aucun questionnaire médical."},
    {q:"Dans quel délai un litige doit-il être déclaré au titre de la protection juridique de la GAV ?", o:["30 jours ouvrés","5 jours","1 an","2 ans"], e:"Il faut aussi le déclarer avant toute démarche juridique."}
  ]
};

CONTENU.g3 = {
  essentiel: [
    "Deux solutions face au décès : la temporaire décès (capital aux proches, cible 30-55 ans) et l'assurance obsèques (frais d'obsèques, 55 ans et plus).",
    "La temporaire décès verse un capital de 20 000 à 4 500 000 € au décès toutes causes, ou à l'assuré lui-même en cas de PTIA, et/ou une rente éducation.",
    "Souscription de 18 à 75 ans. Contrat collectif à adhésion facultative : 15 € d'adhésion à l'association ANADAV, une seule fois.",
    "Options : assistance, capital d'urgence de 3 000 €, triplement du capital en cas d'accident, exonération des cotisations en cas d'ITT ou d'IPT.",
    "Fin des garanties : décès à 85 ans, PTIA à 65 ans. Aucun délai de carence en décès et PTIA."
  ],
  sections: [
    {t:"GAV et temporaire décès : complémentaires", h:`
      <table><tr><th>GAV</th><th>Temporaire décès</th></tr>
      <tr><td>Accidents de la vie privée uniquement</td><td>Toutes causes : maladie et accident</td></tr>
      <tr><td>Des petites invalidités jusqu'au décès</td><td>De la PTIA au décès</td></tr>
      <tr><td>Montant indemnitaire</td><td>Montant forfaitaire</td></tr></table>
      <p class="note">Les deux prestations s'additionnent. Entre 45 et 54 ans, 85 % des décès sont dus à une maladie : seule une assurance décès couvre ce risque.</p>`},
    {t:"Les conditions et le capital", h:`
      <ul><li>Souscription de <b>18 à 75 ans</b>.</li>
      <li><b>Capital de 20 000 à 4 500 000 €</b>, forfaitaire et modifiable à tout moment : versé aux bénéficiaires en cas de décès toutes causes, ou à l'assuré lui-même en cas de PTIA.</li>
      <li>Et/ou une <b>rente éducation</b> de 50 à 1 000 € par mois et par enfant.</li>
      <li>Bénéficiaires au choix, modifiables à tout moment.</li>
      <li>Il n'existe pas de garantie décès par maladie seule : c'est toujours décès toutes causes.</li></ul>
      <p class="note">Rappel : IPP de 33 à 65 %, IPT de 66 à 99 %, PTIA à 100 % avec besoin d'une tierce personne.</p>`},
    {t:"Les garanties facultatives", h:`
      <ul><li><b>Assistance</b> à domicile (aide-ménagère, repas, garde d'enfants, soutien psychologique, assistance obsèques…) et en déplacement.</li>
      <li><b>Capital d'urgence</b> : avance de 3 000 € à un bénéficiaire qui le demande, sur acte de décès, déduite du capital.</li>
      <li><b>Triplement du capital</b> décès ou PTIA en cas d'accident, y compris de la circulation.</li>
      <li><b>Exonération des cotisations en cas d'ITT</b> toutes causes, après le 90e jour d'arrêt.</li>
      <li><b>Exonération des cotisations en cas d'IPT</b> toutes causes, après la consolidation.</li></ul>
      <p class="note">Les exonérations sont peu chères et conseillées pour les métiers à risque : toutes les garanties restent acquises sans payer.</p>`},
    {t:"Les garanties incluses", h:`
      <ul><li><b>Double effet</b> : si le conjoint non assuré décède en même temps que l'assuré, ou dans les 24 heures, un second capital égal au capital décès est versé aux enfants à charge.</li>
      <li><b>Garantie provisoire</b> : le décès accidentel est couvert entre la demande d'adhésion et la signature, jusqu'à 150 000 € et 60 jours maximum.</li></ul>`},
    {t:"Cotisations, terme et carence", h:`
      <ul><li>Tarif selon l'âge et le capital ; la sélection médicale peut entraîner une surprime ou des exclusions.</li>
      <li>Paiement mensuel, trimestriel, semestriel ou annuel, mais pas mensuel si la cotisation est inférieure à 10 € par mois. Le fractionnement n'est pas modifiable ensuite.</li>
      <li><b>Adhésion ANADAV : 15 €</b> une seule fois, non due si le client est déjà adhérent, par exemple via un contrat obsèques.</li></ul>
      <table><tr><th>Garantie</th><th>Fin</th></tr>
      <tr><td>Décès</td><td>85 ans</td></tr><tr><td>PTIA</td><td>65 ans</td></tr>
      <tr><td>Rente éducation</td><td>85 ans de l'assuré ou 21 ans de l'enfant (au plus tôt)</td></tr>
      <tr><td>Exonérations ITT et IPT</td><td>65 ans</td></tr><tr><td>Double effet</td><td>67 ans</td></tr></table>
      <p><b>Délais de carence</b> : aucun en décès et PTIA. Pour les exonérations : 3 mois en cas de maladie, 6 mois pour le dos, les troubles psychiques, la dépression ou la fibromyalgie, aucun en cas d'accident.</p>`},
    {t:"Les principales exclusions", h:`
      <ul><li>Le suicide pendant la première année d'assurance.</li>
      <li>La participation active à une guerre, une émeute ou une rixe ; le risque nucléaire.</li>
      <li>Pour le décès accidentel : l'alcool ou les stupéfiants, les compétitions de sports motorisés, les tentatives de record.</li>
      <li>Pour la PTIA et les exonérations : en plus, les maladies antérieures mentionnées au certificat, les tentatives de suicide, les sports extrêmes.</li></ul>`}
  ],
  chiffres: [
    ["Cible de la temporaire décès","30 à 55 ans"],
    ["Cible de l'assurance obsèques","55 ans et plus"],
    ["Âge de souscription de la temporaire décès","18 à 75 ans"],
    ["Capital décès possible","20 000 à 4 500 000 €"],
    ["Rente éducation","50 à 1 000 € par mois et par enfant"],
    ["Capital d'urgence","3 000 €"],
    ["Capital en cas de décès accidentel (option)","Triplé"],
    ["Exonération en cas d'ITT","Après le 90e jour"],
    ["Fin de la garantie décès","85 ans"],
    ["Fin de la garantie PTIA","65 ans"],
    ["Garantie provisoire","150 000 € maximum, 60 jours maximum"],
    ["Frais d'adhésion ANADAV","15 €, une seule fois"]
  ],
  qcm: [
    {q:"Quelle est la cible prioritaire de la temporaire décès ?", o:["Les 30-55 ans","Les plus de 75 ans","Les moins de 18 ans","Uniquement les retraités"], e:"Elle sert à verser un capital aux proches. L'assurance obsèques cible plutôt les 55 ans et plus."},
    {q:"Pourquoi la GAV et la temporaire décès sont-elles complémentaires ?", o:["La GAV couvre les accidents de la vie privée, la temporaire décès couvre aussi le décès par maladie","Elles couvrent exactement les mêmes risques","La temporaire décès couvre seulement les accidents","La GAV couvre la maladie"], e:"Les deux prestations s'additionnent."},
    {q:"Entre 45 et 54 ans, quelle part des décès est due à une maladie ?", o:["85 %","15 %","50 %","30 %"], e:"Seule une assurance décès toutes causes couvre le décès par maladie."},
    {q:"Entre quels âges peut-on souscrire la temporaire décès ?", o:["18 et 75 ans","40 et 85 ans","25 et 65 ans","Sans limite"], e:"Souscription de 18 à 75 ans."},
    {q:"Quel capital décès peut-on choisir avec la temporaire décès ?", o:["De 20 000 à 4 500 000 €","De 850 à 15 000 €","De 1 000 à 50 000 €","Jusqu'à 100 000 € seulement"], e:"Capital forfaitaire, modifiable à tout moment."},
    {q:"À qui le capital de la temporaire décès est-il versé en cas de PTIA ?", o:["À l'assuré lui-même","Aux bénéficiaires désignés","À l'employeur","Aux héritiers uniquement"], e:"En cas de décès, aux bénéficiaires ; en cas de PTIA, à l'assuré."},
    {q:"Peut-on souscrire une garantie décès par maladie seule ?", o:["Non, la garantie est toujours décès toutes causes","Oui, elle est moins chère","Oui, au-delà de 50 ans","Seulement avec la rente éducation"], e:"La garantie couvre maladie et accident."},
    {q:"Que permet la garantie facultative de capital d'urgence ?", o:["Le versement d'une avance de 3 000 € à un bénéficiaire, déduite du capital","Un capital supplémentaire de 3 000 €","Le remboursement des obsèques","Un prêt à taux zéro"], e:"Débloquée sur demande, à réception de l'acte de décès."},
    {q:"Que prévoit l'option de triplement du capital ?", o:["Le capital décès ou PTIA est triplé en cas d'accident, y compris de la circulation","Le capital est triplé après 10 ans","La rente éducation est triplée","Le capital est triplé en cas de maladie grave"], e:"Pour mieux couvrir ce qui est d'autant plus soudain."},
    {q:"À partir de quand l'exonération des cotisations en cas d'ITT s'applique-t-elle ?", o:["Après le 90e jour d'ITT","Dès le premier jour","Après 30 jours","Après 1 an"], e:"Toutes les garanties restent alors acquises sans payer."},
    {q:"Que prévoit la garantie double effet ?", o:["Un second capital aux enfants à charge si le conjoint décède en même temps que l'assuré ou dans les 24 heures","Le doublement du capital en cas d'accident","Deux bénéficiaires obligatoires","Le versement du capital en deux fois"], e:"La garantie double effet est incluse et prend fin à 67 ans."},
    {q:"Que couvre la garantie provisoire de la temporaire décès ?", o:["Le décès accidentel entre la demande d'adhésion et la signature, jusqu'à 150 000 €","Le décès par maladie pendant 1 an","Toutes les causes pendant 60 jours sans limite","Uniquement la PTIA"], e:"Elle dure au maximum 60 jours."},
    {q:"Jusqu'à quel âge la garantie décès de la temporaire décès s'applique-t-elle ?", o:["85 ans","65 ans","75 ans","Toute la vie"], e:"La PTIA, elle, s'arrête à 65 ans."},
    {q:"Jusqu'à quel âge la garantie PTIA de la temporaire décès s'applique-t-elle ?", o:["65 ans","85 ans","67 ans","75 ans"], e:"Aucun capital si la PTIA est déclarée après 65 ans."},
    {q:"Y a-t-il un délai de carence pour la garantie décès de la temporaire décès ?", o:["Non, aucun délai de carence en décès et PTIA","Oui, 1 an","Oui, 3 mois","Oui, 6 mois"], e:"Les carences ne concernent que les exonérations de cotisations."},
    {q:"À quoi correspondent les 15 € payés à l'adhésion de la temporaire décès ?", o:["À l'adhésion à l'association ANADAV, souscriptrice du contrat collectif","Aux frais de dossier de l'agence","À la première cotisation","À l'assistance"], e:"Payés une seule fois, et pas du tout si le client est déjà adhérent."},
    {q:"Dans quel cas le paiement mensuel n'est-il pas possible pour la temporaire décès ?", o:["Quand la cotisation est inférieure à 10 € par mois","Quand le capital dépasse 100 000 €","Après 60 ans","Quand il y a une rente éducation"], e:"Le fractionnement choisi n'est plus modifiable ensuite."},
    {q:"Quelle exclusion s'applique à la garantie décès toutes causes pendant la première année ?", o:["Le suicide","L'accident de la route","La maladie","Le décès à l'étranger"], e:"Le suicide est exclu la première année, et la première année d'une augmentation de garantie pour le supplément."}
  ]
};

CONTENU.g4 = {
  essentiel: [
    "Moins de 50 ans et capital inférieur à 50 000 € : une question unique. Sinon, questionnaire simplifié (4 questions) ou complet (22 questions).",
    "Rente éducation : une garantie par enfant (10 au maximum), de 50 à 1 000 € par mois, majorée de 30 % à 12 ans et de 100 % à 18 ans.",
    "Elle est versée jusqu'à 21 ans, ou 26 ans en cas d'études, à vie si l'enfant est handicapé, chaque trimestre.",
    "Capital recommandé : 1 an de revenu net, plus 6 mois de revenu net par personne du foyer.",
    "Vente en 4 étapes : découverte, mise en situation, budget, présentation des solutions. Argument : l'État ne verse qu'environ 4 000 € au décès d'un salarié du privé."
  ],
  sections: [
    {t:"Les formalités médicales", h:`
      <table><tr><th>Situation</th><th>Formalité</th></tr>
      <tr><td>Moins de 50 ans, capital inférieur à 50 000 €</td><td>Question unique : arrêt de travail en cours, ou de plus de 21 jours sur les 5 dernières années ?</td></tr>
      <tr><td>Question unique avec un oui, ou capital de 50 000 à 200 000 € avant 50 ans</td><td>Questionnaire simplifié (4 questions)</td></tr>
      <tr><td>Au moins un oui au questionnaire simplifié, ou assuré de 50 ans et plus</td><td>Questionnaire complet (22 questions)</td></tr>
      <tr><td>Au-delà de 200 000 €</td><td>Questionnaire complet et autres examens selon le capital (rapport médical, bilan sanguin, examen cardiologique…)</td></tr></table>`},
    {t:"La rente éducation", h:`
      <p>Un enfant coûte en moyenne 9 000 € par an (environ 7 500 € avant 14 ans, 12 500 € de 14 à 20 ans), soit 180 000 € jusqu'à 20 ans. En cas de décès, l'autre parent fait face seul.</p>
      <ul><li>Une garantie par enfant de l'assuré, <b>10 enfants au maximum</b>, âgés de moins de 25 ans à l'adhésion.</li>
      <li>Montant de <b>50 à 1 000 €</b> par mois et par enfant, modifiable à tout moment.</li>
      <li>Majorée de <b>30 %</b> aux 12 ans de l'enfant et de <b>100 %</b> à ses 18 ans.</li>
      <li>Versée chaque <b>trimestre</b>, jusqu'à 21 ans, ou 26 ans s'il poursuit ses études, et <b>à vie</b> s'il est ou devient handicapé.</li>
      <li>Souscrite seule ou avec le capital décès. Âge maximum de l'assuré : 75 ans.</li></ul>
      <p class="note">Exemple : une rente de 300 € par mois passe à 390 € aux 12 ans, puis 600 € aux 18 ans. Moments clés pour en parler : naissance, séparation, entrée au collège ou au lycée, début des études.</p>`},
    {t:"Quatre profils, quatre attentes", h:`
      <table><tr><th>Profil</th><th>Attentes</th><th>Solution</th></tr>
      <tr><td>30-50 ans avec enfants</td><td>Maintenir le niveau de vie de la famille, financer ses projets (études)</td><td>Temporaire décès</td></tr>
      <tr><td>30-50 ans sans enfant</td><td>Maintenir le niveau de vie du conjoint, lui léguer quelque chose</td><td>Temporaire décès</td></tr>
      <tr><td>Plus de 50 ans avec enfants</td><td>Aider ses enfants, retraite sereine du conjoint, ne pas être une charge</td><td>Temporaire décès et/ou obsèques</td></tr>
      <tr><td>Plus de 50 ans sans enfant</td><td>Retraite sereine du conjoint, léguer, ne pas être une charge</td><td>Temporaire décès et/ou obsèques</td></tr></table>`},
    {t:"La démarche en 4 étapes", h:`
      <ol><li><b>Découverte des besoins</b> avec NEO et le guide découverte : situation, famille, finances, loisirs.</li>
      <li><b>Mise en situation</b> : faire prendre conscience des conséquences d'un décès. « Si vous n'étiez plus là, comment seraient assurées les dépenses de votre famille ? »</li>
      <li><b>Détermination du budget</b> : « Quel budget consacrez-vous à votre voiture ? À votre maison ? À votre famille ? »</li>
      <li><b>Présentation des solutions</b> : parler des risques couverts et des assistances, pas du produit.</li></ol>
      <p class="note">Arguments : l'État verse environ 4 000 € au décès d'un salarié du privé ; des obsèques coûtent en moyenne 4 000 à 5 000 € ; l'accompagnement psychologique et l'aide au quotidien sont payants.</p>`},
    {t:"Calculer le capital recommandé", h:`
      <p><b>1 an de revenu net + 6 mois de revenu net par personne du foyer</b> (conjoint, enfants).</p>
      <p>Exemple : une femme qui gagne 30 000 € net, mariée avec 2 enfants : 30 000 + (15 000 × 3) = <b>75 000 €</b>.</p>
      <p>Tarifs indicatifs pour un assuré de 42 ans : 22,30 € par mois pour 75 000 €, 41,48 € pour 150 000 €, 73,97 € pour 300 000 €.</p>`},
    {t:"Les points forts", h:`
      <ul><li><b>Flexibilité</b> : choix et changement à tout moment du capital et des bénéficiaires.</li>
      <li><b>Pas d'impôts</b> sur le capital.</li>
      <li><b>Moins cher à deux</b> : −10 % sur le 2e contrat souscrit pour le conjoint dans l'année.</li>
      <li><b>Obligation de rechercher les bénéficiaires.</b></li>
      <li><b>Juste prix</b> : les cotisations restent très inférieures au capital, même après des décennies.</li></ul>`},
    {t:"Les objections", h:`
      <table><tr><th>Objection</th><th>Réponse</th></tr>
      <tr><td>« J'ai de l'argent de côté »</td><td>C'est bien, mais votre épargne peut ne pas suffire à tout</td></tr>
      <tr><td>« J'ai une assurance décès par mon travail »</td><td>En connaissez-vous le montant ? Est-ce suffisant pour votre famille ?</td></tr>
      <tr><td>« Je ne suis pas concerné »</td><td>J'aimerais vous dire que vous avez raison, mais mon métier me dit l'inverse</td></tr>
      <tr><td>« C'est à fond perdu »</td><td>C'est l'objet d'une assurance : vous couvrir sans toucher à votre épargne</td></tr>
      <tr><td>« Je ne sais pas ce que j'ai déjà »</td><td>Apportez vos avis d'échéance au rendez-vous, on regardera ensemble</td></tr></table>`},
    {t:"La souscription dans iVie", h:`
      <ul><li>Signature électronique : e-mail et numéro de portable obligatoires. Émission automatique si l'acceptation médicale est à tarif normal.</li>
      <li>Signature en différé par e-mail : le client a 48 heures pour signer, sinon tout est à refaire.</li>
      <li>En cours de contrat : on peut modifier le capital, la rente, les garanties facultatives. Le changement de bénéficiaire prend effet immédiatement ; le changement de fractionnement est interdit.</li>
      <li>Le capital est revalorisé chaque année selon l'évolution du plafond de la Sécurité sociale.</li></ul>`}
  ],
  chiffres: [
    ["Question unique : conditions","Moins de 50 ans et capital inférieur à 50 000 €"],
    ["Questionnaire simplifié","4 questions"],
    ["Questionnaire complet","22 questions"],
    ["Nombre maximum de rentes éducation","10, une par enfant"],
    ["Majoration de la rente éducation","+30 % à 12 ans, +100 % à 18 ans"],
    ["Fin de la rente éducation","21 ans, 26 ans si études, à vie si handicap"],
    ["Coût moyen d'un enfant jusqu'à 20 ans","180 000 €"],
    ["Capital recommandé","1 an de revenu net + 6 mois par personne du foyer"],
    ["Remise sur le contrat du conjoint","−10 %, dans l'année"],
    ["Délai de signature en différé","48 heures"]
  ],
  qcm: [
    {q:"Quelle formalité médicale s'applique à un assuré de 35 ans qui demande un capital de 40 000 € ?", o:["Une question unique","Le questionnaire complet de 22 questions","Un examen médical","Aucune formalité"], e:"Moins de 50 ans et capital inférieur à 50 000 € : question unique."},
    {q:"Sur quoi porte la question unique de la temporaire décès ?", o:["Un arrêt de travail en cours, ou de plus de 21 jours sur les 5 dernières années","Le poids et la taille","Le tabac","Les antécédents familiaux"], e:"Si la réponse est oui, on passe au questionnaire simplifié."},
    {q:"Quelle formalité médicale s'applique à un assuré de 55 ans pour la temporaire décès ?", o:["Le questionnaire complet de 22 questions","La question unique","Le questionnaire simplifié de 4 questions","Aucune"], e:"À partir de 50 ans, c'est le questionnaire complet."},
    {q:"Combien de questions compte le questionnaire de santé simplifié ?", o:["4","1","10","22"], e:"Le questionnaire complet en compte 22."},
    {q:"Combien de garanties rente éducation un assuré peut-il souscrire au maximum ?", o:["10, une par enfant","1 pour tous les enfants","3","Sans limite"], e:"Une garantie par enfant déclaré, 10 au maximum."},
    {q:"Quel montant de rente éducation peut-on choisir par enfant ?", o:["De 50 à 1 000 € par mois","De 20 à 500 € par mois","De 100 à 2 000 € par mois","Un montant fixe de 300 €"], e:"Le montant est modifiable à tout moment."},
    {q:"Comment évolue la rente éducation avec l'âge de l'enfant ?", o:["+30 % à ses 12 ans et +100 % à ses 18 ans","+10 % chaque année","Elle baisse à 18 ans","Elle reste fixe"], e:"Exemple : 300 € deviennent 390 € à 12 ans et 600 € à 18 ans."},
    {q:"Une rente éducation de 300 € par mois a été souscrite. Combien l'enfant touche-t-il par mois après ses 18 ans ?", o:["600 €","390 €","300 €","900 €"], e:"La rente est majorée de 100 % au 18e anniversaire.", calc:true},
    {q:"Jusqu'à quel âge la rente éducation est-elle versée à un enfant qui poursuit ses études ?", o:["26 ans","21 ans","18 ans","30 ans"], e:"21 ans sinon, et à vie si l'enfant est handicapé."},
    {q:"À quel rythme la rente éducation est-elle versée ?", o:["Chaque trimestre","Chaque mois","Une fois par an","En une seule fois"], e:"Une rente de 300 € par mois est donc versée 900 € par trimestre."},
    {q:"Peut-on souscrire la rente éducation sans capital décès ?", o:["Oui, elle peut être souscrite seule","Non, jamais","Seulement après 50 ans","Seulement avec la GAV"], e:"Seule ou en complément du capital décès."},
    {q:"Comment calcule-t-on le capital décès recommandé ?", o:["1 an de revenu net, plus 6 mois de revenu net par personne du foyer","10 fois le revenu annuel","Le montant du crédit immobilier","3 mois de revenu par enfant"], e:"Astuce de calcul du capital recommandé."},
    {q:"Une femme gagne 30 000 € net par an et vit avec son mari et leurs 2 enfants. Quel capital décès lui recommander ?", o:["75 000 €","60 000 €","120 000 €","45 000 €"], e:"30 000 + 3 × 15 000 = 75 000 €.", calc:true},
    {q:"Quelle est la première étape de la démarche de vente en prévoyance décès ?", o:["La découverte des besoins","La présentation du tarif","La signature électronique","Le traitement des objections"], e:"Découverte, mise en situation, budget, présentation des solutions."},
    {q:"Quel est l'objectif de l'étape de mise en situation ?", o:["Faire prendre conscience au client des conséquences d'un décès pour ses proches","Présenter les garanties du contrat","Calculer la cotisation","Vérifier ses contrats auto"], e:"Exemple : « Si vous n'étiez plus là, comment seraient assurées les dépenses de votre famille ? »"},
    {q:"Comment aborder le budget dans la vente de la temporaire décès ?", o:["En comparant ce que le client consacre à sa voiture, à sa maison et à sa famille","En annonçant directement le prix le plus bas","En lui demandant son salaire","On ne parle pas de budget"], e:"Le client voit qu'il protège ses biens mais pas toujours sa famille."},
    {q:"Quelle remise s'applique au contrat temporaire décès souscrit pour le conjoint ?", o:["10 % sur le 2e contrat, s'il est souscrit dans l'année","5 % sur les deux contrats","20 % sur le 2e contrat","Aucune"], e:"C'est l'argument « moins cher à deux »."},
    {q:"Que répondre à un client qui dit avoir déjà une assurance décès par son travail ?", o:["En connaissez-vous le montant, et est-il suffisant pour votre famille ?","Alors vous n'avez besoin de rien","Résiliez-la","Elle ne sert à rien"], e:"On l'invite à vérifier ce qu'elle couvre vraiment."},
    {q:"Combien de temps un client a-t-il pour signer une temporaire décès envoyée en signature différée par e-mail ?", o:["48 heures","7 jours","30 jours","24 heures"], e:"Passé ce délai, il faut tout refaire."},
    {q:"Quel changement est interdit en cours de contrat de temporaire décès ?", o:["Le changement de fractionnement des cotisations","Le changement de bénéficiaire","La hausse du capital","L'ajout d'une rente éducation"], e:"Pour changer de fractionnement, il faut résilier et souscrire un nouveau contrat."}
  ]
};

CONTENU.g5 = {
  essentiel: [
    "L'assurance obsèques est un contrat de prévoyance : un capital fixé dès la souscription, de 850 à 15 000 €, versé au décès toutes causes.",
    "Adhésion de 40 à 85 ans, un seul assuré par contrat, sans questionnaire de santé. −10 % sur le 2e contrat du couple, pendant toute la durée.",
    "Carence d'un an pour le décès par maladie ou suicide : seules les cotisations sont remboursées. Pas de carence en cas d'accident.",
    "Le capital va à l'entreprise de pompes funèbres ou à la personne qui a payé, dans les 30 jours. Le surplus revient à la personne désignée, sans droits de succession.",
    "Cotisations viagères ou temporaires, 15 € d'adhésion à l'ANADAV. Assistance avant, pendant et après les obsèques."
  ],
  sections: [
    {t:"Un besoin réel mais mal estimé", h:`
      <ul><li>Coût moyen des obsèques : <b>4 000 à 6 000 €</b>, selon les prestations et le lieu.</li>
      <li>Âge moyen de souscription : <b>65 ans</b>.</li>
      <li>44 % des Français ne connaissent pas le coût réel des obsèques ; 72 % souhaitent les organiser à l'avance.</li>
      <li>La banque peut débloquer jusqu'à 5 000 € sur le compte du défunt pour payer les obsèques, sur facture. Sinon, la famille doit payer : c'est l'obligation alimentaire.</li></ul>
      <p class="verif">À vérifier : la synthèse commerciale du même support cite un coût moyen de 2 500 à 4 500 €.</p>`},
    {t:"Le contrat", h:`
      <p>Contrat de <b>prévoyance</b> : le capital est fixé à la souscription. À l'inverse, un contrat d'épargne verserait le cumul des cotisations payées.</p>
      <ul><li>Adhésion de <b>40 à 85 ans</b> : l'âge se calcule par millésime (année en cours moins année de naissance).</li>
      <li>Un seul assuré par contrat. <b>Réduction couple</b> : −10 % sur le 2e contrat souscrit dans l'année qui suit le premier, pendant toute la durée.</li>
      <li>Date d'effet : au plus tôt le 1er du mois qui suit l'adhésion. Renouvellement le 1er janvier.</li>
      <li><b>Aucun questionnaire de santé</b>, mais un délai de carence.</li></ul>`},
    {t:"Le capital", h:`
      <ul><li>De <b>850 à 15 000 €</b>, modifiable pendant la vie du contrat (la carence ne s'applique qu'au supplément).</li>
      <li>Décès toutes causes. <b>Carence d'un an</b> pour le décès par maladie ou suicide : seules les cotisations versées sont remboursées. Pas de carence en cas d'accident.</li>
      <li>Versé à l'entreprise de pompes funèbres ou à la personne qui a payé la facture, dans les <b>30 jours</b> suivant le dossier complet.</li>
      <li>Si le capital dépasse les frais, le <b>surplus</b> va à la personne désignée au contrat (ou à une association partenaire si l'assuré le souhaite).</li>
      <li><b>Exonéré de droits de succession.</b></li></ul>`},
    {t:"Les cotisations", h:`
      <ul><li><b>Viagères</b> (jusqu'au décès) ou <b>temporaires</b> (sur une durée choisie, de 10 à 20 ans), selon l'âge à l'adhésion.</li>
      <li>Paiement mensuel, trimestriel, semestriel ou annuel.</li>
      <li>Adhésion à l'ANADAV : 15 €, une seule fois.</li>
      <li>Frais : 5 % sur chaque cotisation, 1,30 % sur le capital. Le cumul des cotisations peut dépasser le capital selon l'âge au décès.</li></ul>
      <table><tr><th>Capital de 5 000 €, adhésion à</th><th>Viager</th><th>Sur 10 ans</th><th>Sur 20 ans</th></tr>
      <tr><td>50 ans</td><td>19,73 €</td><td>53,14 €</td><td>29,37 €</td></tr>
      <tr><td>60 ans</td><td>25,53 €</td><td>53,43 €</td><td>31,41 €</td></tr>
      <tr><td>70 ans</td><td>36,31 €</td><td>56,64 €</td><td>38,40 €</td></tr></table>`},
    {t:"L'assistance", h:`
      <p>L'assisteur et un service d'assistance funéraire accompagnent les proches, 24 h/24 et 7 j/7.</p>
      <ul><li><b>Au moment du décès</b> : rapatriement du corps en France, retour d'un proche si le décès a lieu à l'étranger, aide au choix des pompes funèbres et aux démarches.</li>
      <li><b>Pendant les obsèques</b> : gardiennage du domicile jusqu'à 10 heures, car les cambriolages sont fréquents à ce moment-là.</li>
      <li><b>Après</b> : 2 consultations de soutien psychologique par proche, aide-ménagère 20 heures, garde des enfants ou petits-enfants de moins de 15 ans, transfert des animaux, informations sur les démarches.</li></ul>
      <p class="note">Sans surcoût, l'assistance sert aussi de son vivant à l'assuré en cas de maladie ou d'accident : aide à domicile, soutien, rapatriement.</p>`},
    {t:"Mise en réduction et rachat", h:`
      <ul><li><b>Mise en réduction</b> : l'assuré arrête de payer. Il reste couvert pour un capital réduit, proportionnel aux versements ; les autres garanties, dont l'assistance, sont résiliées.</li>
      <li><b>Rachat total</b> : le contrat prend fin et l'assuré récupère la valeur de rachat, diminuée de frais de 5 % la 1re année, puis 0,5 % de moins chaque année pendant 10 ans.</li></ul>`},
    {t:"Arguments et cibles", h:`
      <ul><li>Cibles : seniors retraités ou en activité, de 55 à 85 ans.</li>
      <li>Moments clés : vente d'une complémentaire santé senior, point sur les contrats, <b>passage à la retraite</b> (le client perd le capital décès de l'État ou de son contrat collectif).</li>
      <li>Ventes associées : santé, autonomie, téléassistance, GAV.</li>
      <li>Capital décès de l'État : environ 3 910 € pour un salarié du privé (2024), 9 420 € pour un indépendant (2025), rien pour un retraité.</li></ul>
      <p class="note">L'assurance obsèques n'est ni une assurance vie ni une assurance décès : elle finance ses propres obsèques, alors qu'une assurance décès transmet un capital que les proches utilisent librement.</p>
      <p>Cas pratique : une mère a souscrit 5 000 € ; sa fille a payé 3 750 € de frais d'obsèques. La fille est remboursée des 3 750 € et touche aussi les 1 250 € de surplus.</p>`}
  ],
  chiffres: [
    ["Capital obsèques possible","850 à 15 000 €"],
    ["Âge d'adhésion","40 à 85 ans"],
    ["Coût moyen des obsèques","4 000 à 6 000 €"],
    ["Âge moyen de souscription","65 ans"],
    ["Délai de carence décès par maladie","1 an"],
    ["Délai de versement du capital","30 jours après le dossier complet"],
    ["Réduction couple","−10 % sur le 2e contrat, toute la durée"],
    ["Somme que la banque peut débloquer sur le compte du défunt","Jusqu'à 5 000 €"],
    ["Gardiennage du domicile pendant les obsèques","10 heures"],
    ["Soutien psychologique des proches","2 consultations par personne"],
    ["Tarif viager, 5 000 € à 60 ans","25,53 € par mois"]
  ],
  qcm: [
    {q:"Quel capital peut-on choisir pour l'assurance obsèques ?", o:["De 850 à 15 000 €","De 20 000 à 4 500 000 €","De 100 à 5 000 €","Jusqu'à 50 000 €"], e:"Le capital est modifiable pendant la vie du contrat."},
    {q:"Entre quels âges peut-on adhérer à l'assurance obsèques ?", o:["40 et 85 ans","18 et 75 ans","55 et 90 ans","Sans limite d'âge"], e:"L'âge se calcule par différence de millésime."},
    {q:"Quelle est la différence entre l'assurance obsèques et un contrat d'épargne ?", o:["L'assurance obsèques verse un capital fixé à la souscription, l'épargne verse le cumul des cotisations","Il n'y a aucune différence","L'assurance obsèques rembourse les cotisations","L'épargne n'est versée qu'au décès"], e:"C'est un contrat de type prévoyance."},
    {q:"Faut-il répondre à un questionnaire de santé pour l'assurance obsèques ?", o:["Non, mais il existe un délai de carence","Oui, un questionnaire simplifié","Oui, après 70 ans","Oui, pour un capital supérieur à 5 000 €"], e:"Pas de questionnaire de santé, mais une carence d'un an pour le décès par maladie."},
    {q:"Que touchent les proches si l'assuré meurt de maladie 6 mois après son adhésion à l'assurance obsèques ?", o:["Le remboursement des cotisations versées","Le capital complet","La moitié du capital","Rien du tout"], e:"Pendant la carence d'un an, seules les cotisations sont remboursées."},
    {q:"Y a-t-il un délai de carence en cas de décès accidentel avec l'assurance obsèques ?", o:["Non, la garantie joue dès la date d'effet","Oui, 1 an","Oui, 6 mois","Oui, 3 mois"], e:"La carence d'un an ne concerne que la maladie et le suicide."},
    {q:"À qui le capital de l'assurance obsèques peut-il être versé ?", o:["À l'entreprise de pompes funèbres ou à la personne qui a payé la facture","Uniquement aux enfants","À l'État","Au notaire"], e:"Le bénéficiaire est désigné à la souscription et modifiable."},
    {q:"Le capital obsèques choisi est supérieur aux frais d'obsèques. Que devient le surplus ?", o:["Il est versé à la personne désignée au contrat","Il est conservé par l'assureur","Il est reversé à l'État","Il est perdu"], e:"L'assuré peut aussi choisir de reverser ce surplus à une association partenaire."},
    {q:"Une mère avait souscrit un capital obsèques de 5 000 €. Sa fille a payé 3 750 € de frais. Combien la fille reçoit-elle au total ?", o:["5 000 € : 3 750 € de frais et 1 250 € de surplus","3 750 €","1 250 €","2 500 €"], e:"Remboursement des frais et versement du surplus.", calc:true},
    {q:"Dans quel délai le capital obsèques est-il versé ?", o:["30 jours après réception du dossier complet","1 an","48 heures","6 mois"], e:"Versement par virement, dans les 30 jours."},
    {q:"Le capital de l'assurance obsèques est-il soumis aux droits de succession ?", o:["Non","Oui, entièrement","Oui, au-delà de 5 000 €","Oui, pour les enfants"], e:"Avantage fiscal : exonération des droits de succession."},
    {q:"Quelle réduction s'applique quand un couple souscrit deux assurances obsèques ?", o:["10 % sur le 2e contrat souscrit dans l'année, pendant toute la durée","5 % sur les deux contrats","20 % la première année","Aucune"], e:"Un seul assuré par contrat, mais une remise pour le second."},
    {q:"Combien de temps l'assistance obsèques garde-t-elle le domicile pendant les obsèques ?", o:["Jusqu'à 10 heures","24 heures","Une semaine","2 heures"], e:"Les cambriolages sont fréquents pendant les obsèques."},
    {q:"Qu'est-ce que la mise en réduction d'une assurance obsèques ?", o:["L'arrêt des cotisations, avec un capital réduit qui reste garanti","Le rachat du contrat","La baisse du tarif","L'annulation complète sans rien récupérer"], e:"L'assistance est alors résiliée."},
    {q:"Pourquoi le passage à la retraite est-il un bon moment pour parler d'assurance obsèques ?", o:["Le client perd le capital décès versé par l'État ou son contrat collectif","Ses cotisations santé baissent","Il ne peut plus souscrire de GAV","Les obsèques deviennent gratuites"], e:"Un retraité n'a plus de capital décès de l'État."},
    {q:"Quelle est la différence entre une assurance obsèques et une assurance décès ?", o:["L'assurance obsèques finance ses propres obsèques, l'assurance décès transmet un capital libre aux proches","Il n'y en a aucune","L'assurance décès finance les obsèques","L'assurance obsèques est une assurance vie"], e:"Ni l'une ni l'autre n'est soumise aux droits de succession."},
    {q:"Quel est l'âge moyen de souscription d'une assurance obsèques ?", o:["65 ans","40 ans","80 ans","50 ans"], e:"C'est pourquoi le contrat est proposé dès 40 ans."},
    {q:"Quelle somme la banque peut-elle débloquer sur le compte du défunt pour payer les obsèques ?", o:["Jusqu'à 5 000 €, sur facture","Tout le solde du compte","1 500 €","Rien, le compte est bloqué"], e:"À condition qu'il y ait assez d'argent sur le compte."}
  ]
};

CONTENU.g6 = {
  essentiel: [
    "Trois offres : Noé (domicile enrichie, 44,90 € par mois), Téléalerte (domicile classique, 31,90 €) et Montre connectée (extérieur, 33,90 €).",
    "Crédit d'impôt de 50 %, que le bénéficiaire soit imposable ou non : Noé revient à 22,45 € par mois. Sans engagement de durée.",
    "Bracelet étanche avec détection automatique de chute (alerte si la personne ne se relève pas en 50 secondes), portée de 100 mètres.",
    "Noé ajoute un écran tactile : appels vidéo, téléconsultation gratuite 24 h/24, ligne d'écoute Allo Noé, services à la personne, appli Ensemble pour les proches.",
    "La montre est géolocalisée, se recharge chaque jour et ne détecte pas les chutes. La Téléalerte se propose en repli si Noé est trop cher."
  ],
  sections: [
    {t:"Les enjeux", h:`
      <ul><li>80 % des seniors veulent vieillir chez eux.</li>
      <li>Les chutes représentent 9 accidents sur 10 chez les seniors. Un senior sur deux est hospitalisé après une chute, et un sur deux ne peut pas rentrer chez lui ensuite.</li>
      <li>Un mois de maison de retraite (environ 2 500 €) coûte autant que des années de téléassistance.</li>
      <li>Pour l'agence : parmi les plus de 80 ans, 16 % des clients habitation ont quitté leur contrat en deux ans, contre 2 % chez ceux équipés de téléassistance. Le maintien à domicile garde aussi les autres contrats.</li></ul>`},
    {t:"Les trois offres", h:`
      <table><tr><th>Offre</th><th>Pour qui</th><th>Prix par mois</th><th>Après crédit d'impôt</th></tr>
      <tr><td>Noé, téléassistance premium</td><td>À domicile, sécurité et lien avec les proches</td><td>44,90 €</td><td>22,45 €</td></tr>
      <tr><td>Téléalerte, téléassistance essentielle</td><td>À domicile, sécurité seule</td><td>31,90 €</td><td>15,95 €</td></tr>
      <tr><td>Montre connectée, téléassistance mobile</td><td>À l'extérieur, géolocalisée</td><td>33,90 €</td><td>16,95 €</td></tr></table>
      <p>Frais d'installation à domicile : 109,90 €, ou 44,90 € sans déplacement de technicien. Montre : 44,90 € de mise en service et d'envoi. <b>Sans engagement de durée</b> depuis 2021 ; le retour du matériel est à la charge du client.</p>`},
    {t:"Le bracelet et Noé", h:`
      <ul><li>Bracelet <b>100 % étanche</b>, porté jour et nuit, même sous la douche ; portée de <b>100 mètres</b> autour de la centrale, donc aussi au jardin.</li>
      <li><b>Détection automatique de chute</b> : l'alerte part si la personne ne s'est pas relevée en 50 secondes. Alerte manuelle possible par simple pression.</li>
      <li>Le centre d'alerte répond en moins d'une minute, échange avec la personne, puis prévient un proche ou les secours.</li>
      <li><b>Avec Noé</b>, l'écran tactile permet : appels vidéo, photos et messages des proches, téléconsultation gratuite et illimitée avec un généraliste qui peut faire une ordonnance, ligne d'écoute <b>Allo Noé</b> du lundi au samedi de 8 h à 20 h, mise en relation avec des services à la personne (payants mais éligibles au crédit d'impôt).</li>
      <li>L'appli gratuite <b>Ensemble</b> permet à toute la famille de rester en contact.</li></ul>`},
    {t:"La montre connectée", h:`
      <ul><li>Une vraie montre, géolocalisée partout en France métropolitaine, avec un bouton d'alerte.</li>
      <li>Autonomie de 24 à 48 h : à recharger tous les jours, non étanche, on ne dort pas avec.</li>
      <li><b>Pas de détection de chute.</b> Elle protège uniquement à l'extérieur du domicile.</li></ul>
      <p class="note">Si le client hésite (taille, recharge, réseau faible), proposer plutôt la téléassistance à domicile.</p>`},
    {t:"Le crédit d'impôt", h:`
      <p>Le bénéficiaire qui paie son abonnement a droit à un <b>crédit d'impôt de 50 %</b> au titre des services à la personne. S'il est imposable, la somme est déduite de ses impôts ; sinon, elle lui est remboursée. Il reçoit chaque année une attestation fiscale.</p>
      <p class="note">Des aides comme l'APA ou la PCH peuvent aussi financer le service, sous conditions.</p>`},
    {t:"Installation et qualité", h:`
      <ul><li>Un technicien installe et explique le matériel à domicile ; une simple prise électrique suffit. Rendez-vous sous 72 heures, installation en 10 jours en moyenne. La montre arrive en 3 jours en moyenne.</li>
      <li>SAV : rendez-vous sous 48 heures. Maintenance incluse, pile du bracelet comprise (elle dure environ 3 ans).</li>
      <li>Si le réseau est trop faible pour Noé, le technicien peut basculer sur Téléalerte.</li>
      <li>Conseil au client : appuyer sur le bouton une fois par semaine pour vérifier que le bracelet fonctionne.</li></ul>`},
    {t:"La démarche commerciale", h:`
      <p>Cibles : les clients qui ont un proche de plus de 75 ans, une personne isolée ou handicapée dans leur entourage ; les clients de plus de 75 ans ; les seniors vivant seuls.</p>
      <p>Signaux d'alerte : une chute, une sortie d'hôpital, un déménagement, le décès d'un proche.</p>
      <p><b>Qualifier le besoin</b> : a-t-il déjà chuté ou fait un malaise ? Où ? Sort-il seul, dans des lieux isolés ? Reçoit-il de la visite ? Chutes à domicile → Noé ; sorties seul en lieu isolé → Montre connectée.</p>
      <p class="note">« La téléassistance, ce n'est pas pour les personnes âgées : c'est pour les personnes qui veulent rester chez elles plus longtemps. »</p>`},
    {t:"Les objections", h:`
      <table><tr><th>Objection</th><th>Réponse</th></tr>
      <tr><td>« Je suis en bonne santé »</td><td>50 % des chutes sont dues au logement : le problème, ce n'est pas vous, c'est votre logement</td></tr>
      <tr><td>« Mes enfants peuvent m'aider »</td><td>Les appelleriez-vous au milieu de la nuit ? Nous répondons 24 h/24 en moins d'une minute</td></tr>
      <tr><td>« C'est trop compliqué »</td><td>Pas besoin d'internet, on l'installe et on l'explique ; c'est sans engagement</td></tr>
      <tr><td>« C'est trop cher »</td><td>22,45 € par mois après crédit d'impôt, moins d'un euro par jour pour rester chez soi</td></tr>
      <tr><td>« J'ai un portable »</td><td>Inconscient après une chute, vous ne pourrez pas appeler ; le bracelet alerte tout seul</td></tr></table>`},
    {t:"La souscription", h:`
      <ul><li>Devis sur l'extranet de téléassistance, accessible depuis l'univers Santé de SMART.</li>
      <li>Après la souscription : envoyer les conditions particulières, les conditions générales et le mandat SEPA au service client.</li>
      <li>Dans NEO, tracer l'opportunité à la main : « Projet remis » à la remise du devis, puis « Affaire conclue » une fois le contrat signé.</li></ul>`}
  ],
  chiffres: [
    ["Noé, prix par mois","44,90 €, soit 22,45 € après crédit d'impôt"],
    ["Téléalerte, prix par mois","31,90 €, soit 15,95 € après crédit d'impôt"],
    ["Montre connectée, prix par mois","33,90 €, soit 16,95 € après crédit d'impôt"],
    ["Crédit d'impôt","50 %, imposable ou non"],
    ["Frais d'installation à domicile","109,90 € (44,90 € sans technicien)"],
    ["Engagement de durée","Aucun"],
    ["Délai avant alerte automatique après une chute","50 secondes"],
    ["Portée du bracelet","100 mètres"],
    ["Horaires d'Allo Noé","Lundi au samedi, 8 h à 20 h"],
    ["Autonomie de la montre","24 à 48 h, recharge quotidienne"],
    ["Délai de rendez-vous d'installation","Moins de 72 heures"]
  ],
  qcm: [
    {q:"Quelles sont les trois offres de téléassistance ?", o:["Noé, Téléalerte et la Montre connectée","Noé, Allo Noé et Ensemble","Téléalerte, Qare et la Montre connectée","Bracelet, médaillon et boîtier"], e:"Deux offres à domicile et une offre mobile."},
    {q:"Quel est le prix mensuel de Noé ?", o:["44,90 €","31,90 €","33,90 €","24,90 €"], e:"Soit 22,45 € par mois après crédit d'impôt."},
    {q:"Combien coûte Noé chaque mois après le crédit d'impôt ?", o:["22,45 €","44,90 €","15,95 €","30,00 €"], e:"44,90 € moins 50 % de crédit d'impôt.", calc:true},
    {q:"Quel est le prix mensuel de la Téléalerte ?", o:["31,90 €","44,90 €","33,90 €","19,90 €"], e:"Soit 15,95 € par mois après crédit d'impôt."},
    {q:"Le crédit d'impôt de 50 % sur la téléassistance concerne-t-il un bénéficiaire non imposable ?", o:["Oui, la somme lui est remboursée par le fisc","Non, il faut être imposable","Seulement après 75 ans","Seulement pour Noé"], e:"Imposable : déduction ; non imposable : remboursement."},
    {q:"Y a-t-il un engagement de durée pour la téléassistance ?", o:["Non, aucun engagement depuis 2021","Oui, 1 an","Oui, 3 ans","Oui, 6 mois"], e:"Un argument pour rassurer le client hésitant."},
    {q:"Au bout de combien de temps le bracelet déclenche-t-il une alerte automatique après une chute ?", o:["50 secondes si la personne ne s'est pas relevée","5 minutes","10 secondes","Il ne la déclenche jamais seul"], e:"Le bracelet détecte la chute et l'immobilité."},
    {q:"Quelle est la portée du bracelet de téléassistance à domicile ?", o:["100 mètres autour de la centrale","10 mètres","1 kilomètre","Partout en France"], e:"Il fonctionne donc aussi au jardin."},
    {q:"Peut-on garder le bracelet de téléassistance sous la douche ?", o:["Oui, il est 100 % étanche","Non, il faut l'enlever","Seulement quelques minutes","Seulement celui de la montre"], e:"Il se porte jour et nuit, en toutes circonstances."},
    {q:"Laquelle de ces fonctions est propre à Noé ?", o:["Les appels vidéo avec la famille sur l'écran tactile","La détection automatique de chute","Le centre d'alerte 24 h/24","Le bouton d'alerte manuel"], e:"La détection de chute et le centre d'alerte existent aussi avec la Téléalerte."},
    {q:"Quels sont les horaires de la ligne d'écoute Allo Noé ?", o:["Du lundi au samedi, de 8 h à 20 h","24 h/24 et 7 j/7","Du lundi au vendredi, de 9 h à 17 h","Le week-end uniquement"], e:"Un service inclus dans l'abonnement Noé."},
    {q:"La téléconsultation incluse dans Noé est-elle payante ?", o:["Non, elle est gratuite et illimitée","Oui, 25 € par consultation","Oui, au-delà de 6 par an","Elle n'existe pas avec Noé"], e:"Le généraliste peut envoyer une ordonnance à la pharmacie."},
    {q:"Comment s'appelle l'application qui permet aux proches de communiquer avec un abonné Noé ?", o:["Ensemble","Qare","Allo Noé","SMART"], e:"Gratuite pour toute la famille."},
    {q:"Quelle est la principale limite de la Montre connectée ?", o:["Elle ne détecte pas les chutes et doit être rechargée chaque jour","Elle ne fonctionne qu'à la maison","Elle n'a pas de bouton d'alerte","Elle n'est pas géolocalisée"], e:"Elle protège uniquement à l'extérieur du domicile."},
    {q:"Un client âgé chute régulièrement chez lui mais sort peu. Quelle offre lui proposer ?", o:["Noé","La Montre connectée","Aucune","Une GAV seule"], e:"Les chutes à domicile orientent vers la téléassistance à domicile."},
    {q:"Un client se promène souvent seul en forêt et a déjà fait un malaise dehors. Quelle offre lui proposer ?", o:["La Montre connectée","Noé","La Téléalerte","Un deuxième bracelet"], e:"Sorties seul en lieu isolé : téléassistance mobile géolocalisée."},
    {q:"Quand faut-il proposer la Téléalerte plutôt que Noé ?", o:["En repli, si le client trouve Noé trop cher ou trop compliqué","Toujours en premier","Uniquement pour les moins de 60 ans","Pour les sorties à l'extérieur"], e:"Noé est l'offre la plus complète, la Téléalerte la solution de repli."},
    {q:"Que répondre à un client qui dit « J'ai un portable, j'appellerai les secours » ?", o:["Inconscient après une chute, vous ne pourrez pas appeler, le bracelet alerte tout seul","Vous avez raison, c'est suffisant","Les portables sont interdits","Le portable remplace la téléassistance"], e:"Le bracelet étanche alerte même sous la douche."},
    {q:"Dans quel délai le rendez-vous d'installation de la téléassistance est-il fixé ?", o:["Moins de 72 heures","Moins de 2 semaines","Le jour même","1 mois"], e:"L'installation a lieu en 10 jours en moyenne après la souscription."},
    {q:"Que faut-il faire dans NEO après la vente d'une téléassistance ?", o:["Tracer l'opportunité à la main : projet remis, puis affaire conclue","Rien, tout est automatique","Créer un sinistre","Faire un avenant sur le contrat habitation"], e:"La téléassistance n'est pas tracée automatiquement."}
  ]
};
