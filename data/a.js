/* Partie A – Fondamentaux de l'assurance.
   Convention : dans chaque question, la PREMIÈRE proposition est la bonne ; l'appli mélange à l'affichage.
   Chaque énoncé doit se comprendre seul (les questions sont tirées au hasard) : jamais « Et… », « Même… » ni phrase à compléter.
   calc:true = calcul de remboursement ; v:true = point à vérifier avec le formateur. */
window.CONTENU = window.CONTENU || {};

CONTENU.a1 = {
  essentiel: [
    "L'assurance est un contrat : contre une cotisation, l'assureur s'engage à garantir le souscripteur si un risque aléatoire prévu au contrat se réalise.",
    "Quatre acteurs : l'assureur, le souscripteur, l'assuré et le bénéficiaire.",
    "Le souscripteur signe le contrat et paie la cotisation.",
    "L'assuré est la personne (ou le bien) sur qui repose le risque ; le bénéficiaire reçoit la prestation.",
    "Une même personne peut être à la fois souscripteur, assuré et bénéficiaire."
  ],
  sections: [
    {t:"La définition", h:`
      <p class="note">L'assurance est un contrat par lequel, en contrepartie d'une <b>cotisation</b>, l'<b>assureur</b> s'engage à garantir le <b>souscripteur</b> en cas de réalisation d'un <b>risque aléatoire</b> prévu au contrat.</p>
      <p>Trois idées dans cette phrase : un échange (cotisation contre garantie), un engagement de l'assureur, et un événement incertain défini à l'avance.</p>`},
    {t:"Les quatre acteurs", h:`
      <table><tr><th>Acteur</th><th>Rôle</th></tr>
      <tr><td>Assureur</td><td>Accorde la garantie et verse la prestation si le risque se réalise</td></tr>
      <tr><td>Souscripteur</td><td>Signe le contrat et paie la cotisation</td></tr>
      <tr><td>Assuré</td><td>Personne sur qui repose le risque</td></tr>
      <tr><td>Bénéficiaire</td><td>Reçoit la prestation</td></tr></table>`},
    {t:"Un ou plusieurs rôles", h:`
      <ul><li><b>Complémentaire santé individuelle</b> : le client signe, il est couvert et il est remboursé. Il est souscripteur, assuré et bénéficiaire.</li>
      <li><b>Mutuelle d'entreprise</b> : l'employeur souscrit le contrat collectif, le salarié est l'assuré.</li>
      <li><b>Contrat famille</b> : le souscripteur fait couvrir son conjoint et ses enfants, qui sont assurés.</li></ul>`}
  ],
  chiffres: [
    ["Nombre d'acteurs de l'assurance","4 : assureur, souscripteur, assuré, bénéficiaire"],
    ["Contrepartie de la garantie","La cotisation"],
    ["Qui paie la cotisation ?","Le souscripteur"],
    ["Qui reçoit la prestation ?","Le bénéficiaire"]
  ],
  qcm: [
    {q:"Quelle est la définition du contrat d'assurance ?", o:["Un contrat par lequel, contre une cotisation, l'assureur garantit le souscripteur si un risque aléatoire prévu au contrat se réalise","Un placement financier garanti par l'État","Un contrat par lequel l'assuré s'engage à ne pas avoir de sinistre","Une aide versée à toute personne victime d'un dommage"], e:"Cotisation contre garantie, pour un risque aléatoire prévu au contrat."},
    {q:"Quels sont les quatre acteurs d'un contrat d'assurance ?", o:["L'assureur, le souscripteur, l'assuré et le bénéficiaire","L'assureur, le courtier, l'agent et le client","L'assureur, l'État, l'assuré et le médecin","Le souscripteur, l'employeur, l'assuré et le réassureur"], e:"Assureur, souscripteur, assuré, bénéficiaire."},
    {q:"Dans un contrat d'assurance, qui signe le contrat et paie la cotisation ?", o:["Le souscripteur","Le bénéficiaire","L'assureur","L'assuré, toujours"], e:"Le souscripteur conclut le contrat et en paie la cotisation."},
    {q:"Dans un contrat d'assurance, qui reçoit la prestation lorsque le risque se réalise ?", o:["Le bénéficiaire","Le souscripteur, toujours","L'assureur","Le réassureur"], e:"Le bénéficiaire est la personne qui perçoit la prestation."},
    {q:"Dans un contrat d'assurance, qu'est-ce que l'assuré ?", o:["La personne sur qui repose le risque","La personne qui paie la cotisation","La personne qui reçoit toujours l'indemnité","La compagnie qui accorde la garantie"], e:"L'assuré est celui sur qui pèse le risque couvert."},
    {q:"Un client souscrit une complémentaire santé individuelle pour lui seul. Quel rôle occupe-t-il ?", o:["Souscripteur, assuré et bénéficiaire à la fois","Seulement souscripteur","Seulement assuré","Assureur et bénéficiaire"], e:"Il signe, il est couvert et il est remboursé : il cumule les trois rôles."},
    {q:"Dans une mutuelle d'entreprise, qui est le souscripteur du contrat collectif ?", o:["L'employeur","Le salarié","La caisse primaire d'assurance maladie","Le médecin du travail"], e:"L'employeur souscrit le contrat collectif ; le salarié en est l'assuré."},
    {q:"Que verse le souscripteur en contrepartie de la garantie accordée par l'assureur ?", o:["Une cotisation","Une indemnité","Une franchise","Un capital"], e:"La cotisation (ou prime) est la contrepartie de la garantie."}
  ]
};

CONTENU.a2 = {
  essentiel: [
    "L'assurance repose sur cinq éléments : le risque, la cotisation, le versement, la mutualisation et les statistiques.",
    "La mutualisation répartit le coût des sinistres entre tous les assurés exposés au même risque.",
    "Les statistiques permettent de tarifer le risque selon sa fréquence et son coût.",
    "Ratio combiné = décaissements / encaissements. En dessous de 100 %, l'assureur est rentable.",
    "Ratio S/P (sinistres / primes) : plus il est élevé, plus un client coûte cher à l'assureur."
  ],
  sections: [
    {t:"Les cinq éléments de l'assurance", h:`
      <table><tr><th>Élément</th><th>Définition</th></tr>
      <tr><td>Le risque</td><td>L'événement contre lequel l'assuré souhaite se garantir</td></tr>
      <tr><td>La cotisation</td><td>La somme versée par le souscripteur en contrepartie des garanties</td></tr>
      <tr><td>Le versement</td><td>Les indemnités ou sommes forfaitaires versées au bénéficiaire si l'événement prévu survient</td></tr>
      <tr><td>La mutualisation</td><td>La répartition du coût d'un sinistre entre les assurés soumis au même risque</td></tr>
      <tr><td>Les statistiques</td><td>La fréquence d'un événement et son coût, qui servent à tarifer le risque</td></tr></table>
      <p class="verif">À vérifier : une diapo décrit le risque comme « certain et aléatoire », alors que le cadre juridique le dit « réel, futur, incertain et licite ».</p>`},
    {t:"Le ratio combiné", h:`
      <p class="note">Ratio combiné = décaissements / encaissements</p>
      <ul><li><b>Décaissements</b> : la charge des sinistres (indemnités versées, mais aussi provisions pour les sinistres en cours) et le taux de chargement (frais généraux et de gestion).</li>
      <li><b>Encaissements</b> : les primes des assurés.</li></ul>
      <table><tr><th>Ratio</th><th>Lecture</th></tr>
      <tr><td>Égal à 100 %</td><td>Équilibre : l'assureur ne gagne ni ne perd</td></tr>
      <tr><td>Inférieur à 100 %</td><td>Résultat excédentaire. Plus il baisse, meilleur est le résultat</td></tr>
      <tr><td>Supérieur à 100 %</td><td>Perte technique, que l'assureur peut compenser par ses produits financiers (placements)</td></tr></table>`},
    {t:"Les ratios de sinistralité", h:`
      <p>La part « sinistres » du ratio combiné se mesure par le <b>S/C</b> (sinistres sur cotisations) ou le <b>S/P</b> (sinistres sur primes).</p>
      <p>Appliqué à un client, le ratio S/P montre ce qu'il coûte : plus il est élevé, plus le client coûte cher à l'assureur.</p>`}
  ],
  chiffres: [
    ["Les 5 éléments de l'assurance","Risque, cotisation, versement, mutualisation, statistiques"],
    ["Formule du ratio combiné","Décaissements / encaissements"],
    ["Ratio combiné à l'équilibre","100 %"],
    ["Ratio combiné rentable","Inférieur à 100 %"],
    ["S/P","Sinistres / primes"]
  ],
  qcm: [
    {q:"Qu'appelle-t-on le risque en assurance ?", o:["L'événement contre lequel l'assuré souhaite se garantir","La somme versée par le souscripteur","Le montant maximum de l'indemnité","La probabilité que l'assureur fasse faillite"], e:"Le risque est l'événement que le contrat couvre."},
    {q:"Qu'est-ce que la mutualisation en assurance ?", o:["Répartir le coût des sinistres entre les assurés soumis au même risque","Regrouper plusieurs contrats d'un même client","Partager un risque entre plusieurs assureurs","Rembourser intégralement chaque assuré"], e:"Les cotisations de tous paient les sinistres de quelques-uns."},
    {q:"Sur quoi les statistiques s'appuient-elles pour tarifer un risque ?", o:["Sur la fréquence d'un événement et son coût","Sur l'âge du conseiller","Sur le chiffre d'affaires de l'assureur","Sur le prix pratiqué par la concurrence"], e:"Fréquence et coût moyen permettent de fixer la cotisation."},
    {q:"Qu'est-ce que le « versement » parmi les éléments de l'assurance ?", o:["Les indemnités ou sommes forfaitaires versées au bénéficiaire si l'événement prévu survient","La cotisation payée par le souscripteur","La commission versée au conseiller","Le remboursement de la cotisation en fin de contrat"], e:"C'est la prestation de l'assureur."},
    {q:"Comment se calcule le ratio combiné d'un assureur ?", o:["Décaissements divisés par encaissements","Encaissements divisés par décaissements","Nombre de sinistres divisé par nombre de contrats","Primes moins sinistres"], e:"Ratio combiné = ce que l'assureur décaisse / ce qu'il encaisse."},
    {q:"Que signifie un ratio combiné de 100 % ?", o:["L'assureur est à l'équilibre : il ne gagne ni ne perd","L'assureur est très rentable","L'assureur rembourse 100 % des frais réels","L'assureur est en faillite"], e:"À 100 %, dépenses et primes s'équilibrent."},
    {q:"Un assureur affiche un ratio combiné de 95 %. Que peut-on en conclure ?", o:["Son résultat technique est excédentaire","Il perd de l'argent","Il est exactement à l'équilibre","Il doit augmenter ses tarifs de 95 %"], e:"Sous 100 %, les dépenses sont inférieures aux primes encaissées."},
    {q:"Un assureur a un ratio combiné supérieur à 100 %. Comment peut-il compenser cette perte technique ?", o:["Par ses produits financiers, issus de la gestion de ses placements","Par une baisse de ses tarifs","Par la réassurance uniquement","Il ne peut pas la compenser"], e:"Les produits financiers peuvent compenser une perte technique."},
    {q:"Qu'inclut la charge des sinistres dans le calcul du ratio combiné ?", o:["Les indemnités versées et les provisions pour les sinistres en cours","Uniquement les indemnités déjà versées","Les frais de gestion de l'assureur","Les primes encaissées"], e:"Le coût des sinistres comprend les indemnités et les provisions pour sinistres en cours."},
    {q:"Que représente le taux de chargement dans le ratio combiné ?", o:["Les frais généraux et de gestion de l'assureur","Le nombre de sinistres déclarés","La part de la cotisation reversée à l'État","Le taux de remboursement moyen"], e:"Le taux de chargement couvre les frais généraux et de gestion."},
    {q:"Que mesure le ratio S/P d'un client ?", o:["Ce que coûtent ses sinistres par rapport aux primes qu'il paie","Le nombre de contrats qu'il détient","Son ancienneté chez l'assureur","Son niveau de satisfaction"], e:"S/P = sinistres / primes. Plus il est élevé, plus le client coûte cher."},
    {q:"Un assureur encaisse 200 millions d'euros de primes et décaisse 210 millions. Quel est son ratio combiné ?", o:["105 %","95 %","10 %","210 %"], e:"210 / 200 = 105 % : perte technique."}
  ]
};

CONTENU.a3 = {
  essentiel: [
    "L'assurance inverse le cycle économique : l'assureur encaisse la cotisation avant de connaître le coût de ce qu'il vend.",
    "Le principe fondamental est la recherche de l'équilibre financier.",
    "Il repose sur la mutualité, l'homogénéité, la sélection et la division des risques.",
    "Coassurance : plusieurs assureurs portent ensemble un même risque. Réassurance : l'assureur s'assure lui-même auprès d'un réassureur.",
    "Sans surveillance du portefeuille, les bons risques partent et les mauvais restent."
  ],
  sections: [
    {t:"L'inversion du cycle économique", h:`
      <p>Une entreprise classique connaît son coût de production avant de fixer son prix. L'assureur, lui, fixe et encaisse la cotisation <b>avant</b> de savoir combien coûteront les sinistres. D'où l'importance des principes qui suivent.</p>`},
    {t:"Les principes de l'équilibre financier", h:`
      <table><tr><th>Principe</th><th>Idée</th></tr>
      <tr><td>Mutualité</td><td>Les cotisations de tous financent les sinistres de quelques-uns</td></tr>
      <tr><td>Homogénéité des risques</td><td>Des risques semblables, garantis par le même contrat, dont le tarif reflète bien la probabilité en coût et en fréquence</td></tr>
      <tr><td>Sélection des risques</td><td>Choisir les risques pour améliorer le portefeuille, réduire les sinistres et donc les tarifs</td></tr>
      <tr><td>Division des risques</td><td>Ne pas porter seul un risque trop lourd : coassurance et réassurance</td></tr></table>`},
    {t:"Coassurance et réassurance", h:`
      <ul><li><b>Coassurance</b> : plusieurs assureurs se réunissent pour porter ensemble un même risque, dans un contrat commun. Utile quand le risque et les montants sont élevés.</li>
      <li><b>Réassurance</b> : l'assureur s'assure à son tour auprès d'un réassureur pour une partie de ses risques. Il reste <b>seul responsable</b> vis-à-vis de ses clients et devient lui-même l'assuré du réassureur.</li></ul>
      <p>Les deux techniques peuvent se combiner.</p>`},
    {t:"La surveillance du portefeuille", h:`
      <table><tr><th>Sans surveillance ni moralisation</th><th>Avec sélection, moralisation, prévention</th></tr>
      <tr><td>Dégradation du risque</td><td>Amélioration du risque</td></tr>
      <tr><td>Déficit technique</td><td>Excédents techniques</td></tr>
      <tr><td>Hausse des tarifs</td><td>Baisse ou maintien des tarifs</td></tr>
      <tr><td>Les bons risques partent, les mauvais restent</td><td>Les bons risques restent, les mauvais sont écartés</td></tr></table>`}
  ],
  chiffres: [
    ["Principe fondamental de l'assurance","La recherche de l'équilibre financier"],
    ["Les 4 principes","Mutualité, homogénéité, sélection, division des risques"],
    ["Les 2 techniques de division des risques","Coassurance et réassurance"],
    ["Caractéristique remarquable de l'assurance","L'inversion du cycle économique"]
  ],
  qcm: [
    {q:"Quel est le principe fondamental que cherche à respecter toute l'activité d'assurance ?", o:["La recherche de l'équilibre financier","La croissance du nombre de contrats","La baisse continue des tarifs","Le remboursement intégral de tous les sinistres"], e:"Tout le processus vise l'équilibre financier."},
    {q:"Qu'appelle-t-on l'inversion du cycle économique en assurance ?", o:["L'assureur encaisse la cotisation avant de connaître le coût réel des sinistres","L'assuré paie après avoir été indemnisé","Les tarifs baissent quand les sinistres augmentent","L'assureur vend ses contrats à perte"], e:"Le prix est fixé et encaissé avant que le coût soit connu."},
    {q:"Qu'est-ce que la coassurance ?", o:["Plusieurs assureurs portent ensemble un même risque dans un contrat commun","Un assureur s'assure auprès d'un réassureur","Deux assurés partagent un même contrat","Un assuré souscrit deux contrats pour le même risque"], e:"La coassurance réunit plusieurs assureurs sur un même risque, souvent élevé."},
    {q:"Qu'est-ce que la réassurance ?", o:["L'assureur s'assure à son tour auprès d'un tiers pour une partie de ses risques","Plusieurs assureurs se partagent un même contrat","L'assuré renouvelle son contrat chaque année","L'assuré change d'assureur"], e:"L'assureur devient lui-même l'assuré du réassureur."},
    {q:"En cas de réassurance, qui reste responsable vis-à-vis du client ?", o:["L'assureur, seul","Le réassureur, seul","L'assureur et le réassureur à parts égales","L'État"], e:"L'assureur reste seul responsable vis-à-vis de ses clients."},
    {q:"Que signifie l'homogénéité des risques ?", o:["Des risques semblables, garantis par un même contrat et dont le tarif reflète la probabilité","Des risques tous identiques au centime près","Un seul tarif pour tous les produits","Un risque couvert par plusieurs assureurs"], e:"Des risques homogènes peuvent être garantis par le même contrat et tarifés de façon juste."},
    {q:"À quoi sert la sélection des risques ?", o:["À améliorer le risque, réduire les sinistres et donc les tarifs","À refuser tous les nouveaux clients","À augmenter le nombre de sinistres","À répartir un risque entre assureurs"], e:"Sélectionner améliore le portefeuille et permet des tarifs plus bas."},
    {q:"Que se passe-t-il dans un portefeuille sans aucune action de surveillance ni de moralisation ?", o:["Les tarifs augmentent, les bons risques partent et les mauvais restent","Les tarifs baissent et les bons risques restent","Le portefeuille s'améliore tout seul","Les sinistres disparaissent"], e:"Dégradation du risque, déficit technique, hausse des tarifs, départ des bons risques."},
    {q:"Quel est l'effet d'une politique de sélection, de moralisation et de prévention sur un portefeuille ?", o:["Les bons risques restent, les mauvais sont écartés, les tarifs baissent ou se maintiennent","Les tarifs augmentent fortement","Les bons risques partent","Le nombre de sinistres augmente"], e:"Amélioration du risque, excédents techniques, tarifs maîtrisés."},
    {q:"Lesquelles de ces techniques servent à diviser les risques ?", o:["La coassurance et la réassurance","La mutualité et la sélection","La franchise et le plafond","La tacite reconduction et l'avenant"], e:"Diviser un risque, c'est le partager entre assureurs (coassurance) ou le transférer en partie (réassurance)."}
  ]
};

CONTENU.a4 = {
  essentiel: [
    "L'assurance se vend par de nombreux canaux : agences, courtiers, banques, plateformes téléphoniques, internet, hypermarchés…",
    "Deux intermédiaires classiques : l'agent d'assurance et le courtier.",
    "L'agent est mandaté par la compagnie ; son portefeuille appartient à la compagnie.",
    "Le courtier est mandaté par ses clients ; son portefeuille lui appartient.",
    "Pour un conseiller salarié, le client n'appartient pas au conseiller : le portefeuille est une responsabilité de suivi."
  ],
  sections: [
    {t:"Les canaux de distribution", h:`
      <p>Cabinets de courtage, agences, banques, plateformes téléphoniques, internet, hypermarchés… L'assurance se distribue partout.</p>`},
    {t:"Agent ou courtier", h:`
      <table><tr><th></th><th>Agent d'assurance</th><th>Courtier</th></tr>
      <tr><td>Statut</td><td>Profession libérale</td><td>Commerçant</td></tr>
      <tr><td>Mandaté par</td><td>La compagnie</td><td>Ses clients</td></tr>
      <tr><td>Propriétaire du portefeuille</td><td>La compagnie</td><td>Le courtier</td></tr></table>
      <p class="note">Moyen mnémotechnique : le courtier travaille pour le client et cherche pour lui chez plusieurs assureurs ; l'agent représente une compagnie.</p>`},
    {t:"Et le conseiller salarié ?", h:`
      <p>Le conseiller d'un réseau salarié vend les produits de son employeur. Le client <b>n'appartient pas</b> au conseiller : son portefeuille représente une responsabilité de suivi.</p>`}
  ],
  chiffres: [
    ["Statut de l'agent d'assurance","Profession libérale, mandaté par la compagnie"],
    ["Statut du courtier","Commerçant, mandaté par ses clients"],
    ["Propriétaire du portefeuille de l'agent","La compagnie"],
    ["Propriétaire du portefeuille du courtier","Le courtier"]
  ],
  qcm: [
    {q:"Par qui l'agent d'assurance est-il mandaté ?", o:["Par la compagnie d'assurance","Par ses clients","Par l'État","Par un courtier"], e:"L'agent représente la compagnie qui le mandate."},
    {q:"Par qui le courtier est-il mandaté ?", o:["Par ses clients","Par une compagnie unique","Par l'État","Par la caisse primaire d'assurance maladie"], e:"Le courtier agit pour le compte de ses clients."},
    {q:"À qui appartient le portefeuille d'un agent d'assurance ?", o:["À la compagnie","À l'agent","Aux clients","Au courtier"], e:"Le portefeuille de l'agent appartient à la compagnie qu'il représente."},
    {q:"À qui appartient le portefeuille d'un courtier ?", o:["Au courtier","Aux compagnies avec lesquelles il travaille","À l'État","Au premier assureur choisi"], e:"Le portefeuille du courtier lui appartient."},
    {q:"Quel est le statut juridique d'un courtier en assurance ?", o:["Commerçant","Profession libérale","Fonctionnaire","Salarié de la compagnie"], e:"Le courtier est un commerçant ; l'agent exerce une profession libérale."},
    {q:"Quel est le statut juridique d'un agent d'assurance ?", o:["Profession libérale","Commerçant","Fonctionnaire","Salarié du courtier"], e:"L'agent d'assurance exerce une profession libérale."},
    {q:"Lequel de ces lieux est aussi un canal de distribution de l'assurance ?", o:["Un hypermarché","Une mairie","Un cabinet médical","Une école"], e:"Agences, courtiers, banques, plateformes, internet, hypermarchés…"},
    {q:"Pour un conseiller salarié d'un réseau, à qui appartiennent les clients qu'il suit ?", o:["Pas au conseiller : son portefeuille est une responsabilité de suivi","Au conseiller, qui peut les emmener s'il part","Aux clients eux-mêmes, sans lien avec l'entreprise","Au courtier du secteur"], e:"Le client n'appartient pas au conseiller."}
  ]
};

CONTENU.a5 = {
  essentiel: [
    "Deux grandes catégories : l'assurance de dommages et l'assurance de personnes.",
    "Dommages : protéger les biens de l'assuré et, via la responsabilité civile, son patrimoine face aux dommages causés à autrui.",
    "Personnes : protéger l'intégrité physique de l'assuré ou épargner pour son avenir (assurance vie).",
    "Dommages : technique de répartition et principe indemnitaire (pas d'enrichissement).",
    "Personnes : technique de capitalisation et principe forfaitaire (somme choisie à l'avance)."
  ],
  sections: [
    {t:"L'assurance de dommages", h:`
      <p>Elle protège le <b>patrimoine</b> de l'assuré :</p>
      <ul><li>en garantissant ses biens pour ses propres dommages ;</li>
      <li>en protégeant indirectement son patrimoine quand il cause un dommage à autrui, grâce à la <b>responsabilité civile</b>.</li></ul>`},
    {t:"L'assurance de personnes", h:`
      <ul><li>Protéger l'<b>intégrité physique</b> de l'assuré : santé, prévoyance, accidents…</li>
      <li>Épargner pour protéger l'<b>avenir</b> de l'assuré : l'assurance vie.</li></ul>
      <p>L'<b>assurance vie</b> garantit le versement d'une somme (capital ou rente) lorsque survient un événement lié à l'assuré : décès, accident, maladie… Trois familles de contrats : <b>épargne, retraite, décès</b>.</p>`},
    {t:"Deux logiques différentes", h:`
      <table><tr><th></th><th>Assurance de dommages</th><th>Assurance de personnes</th></tr>
      <tr><td>Gestion</td><td>Technique de répartition</td><td>Technique de capitalisation</td></tr>
      <tr><td>Prestation</td><td>Principe indemnitaire : l'indemnité correspond au dommage subi, dans la limite des garanties, sans enrichir l'assuré</td><td>Principe forfaitaire : l'indemnité est une somme ou un ensemble de prestations choisis par l'assuré</td></tr></table>`}
  ],
  chiffres: [
    ["Les 2 catégories d'assurance","Dommages et personnes"],
    ["Les 3 familles de contrats d'assurance vie","Épargne, retraite, décès"],
    ["Formes de versement en assurance vie","Capital ou rente"],
    ["Principe de l'assurance de dommages","Indemnitaire"],
    ["Principe de l'assurance de personnes","Forfaitaire"]
  ],
  qcm: [
    {q:"Quelles sont les deux grandes catégories d'assurance ?", o:["L'assurance de dommages et l'assurance de personnes","L'assurance auto et l'assurance habitation","L'assurance obligatoire et l'assurance facultative","L'assurance individuelle et l'assurance collective"], e:"On distingue l'assurance de dommages et l'assurance de personnes."},
    {q:"Quel est l'objet de l'assurance de dommages ?", o:["Protéger le patrimoine de l'assuré","Protéger l'intégrité physique de l'assuré","Constituer une épargne retraite","Verser un capital en cas de décès"], e:"Elle garantit les biens de l'assuré et sa responsabilité envers autrui."},
    {q:"Comment l'assurance de dommages protège-t-elle l'assuré qui a causé un dommage à autrui ?", o:["Par la garantie de responsabilité civile","Par l'assurance vie","Par la garantie décès","Elle ne le protège pas"], e:"La responsabilité civile protège indirectement le patrimoine de l'assuré."},
    {q:"Quel est l'objet de l'assurance de personnes ?", o:["Protéger l'intégrité physique de l'assuré ou épargner pour son avenir","Protéger les biens de l'assuré","Couvrir la responsabilité civile de l'assuré","Garantir les loyers impayés"], e:"Intégrité physique (santé, prévoyance) et épargne (assurance vie)."},
    {q:"Quelles sont les trois familles de contrats d'assurance vie ?", o:["Épargne, retraite et décès","Santé, prévoyance et dépendance","Auto, habitation et responsabilité civile","Capital, rente et franchise"], e:"Contrats épargne, retraite et décès."},
    {q:"Sous quelle forme l'assurance vie peut-elle verser la somme garantie ?", o:["Un capital ou une rente","Uniquement un capital","Uniquement une rente","Un remboursement de frais réels"], e:"L'assurance vie verse un capital ou une rente."},
    {q:"Qu'est-ce que le principe indemnitaire ?", o:["L'indemnité correspond au dommage subi, dans la limite des garanties, sans enrichir l'assuré","L'indemnité est une somme fixée à l'avance par l'assuré","L'assuré reçoit le double de son préjudice","L'indemnité dépend de l'ancienneté du contrat"], e:"Le principe indemnitaire s'applique en assurance de dommages."},
    {q:"Qu'est-ce que le principe forfaitaire ?", o:["L'indemnité est une somme ou un ensemble de prestations choisis par l'assuré","L'indemnité correspond exactement au dommage subi","L'assuré ne reçoit rien","L'indemnité est toujours de 100 % des frais réels"], e:"Le principe forfaitaire s'applique en assurance de personnes."},
    {q:"Quelle technique de gestion s'applique à l'assurance de dommages ?", o:["La répartition","La capitalisation","La réassurance","La coassurance"], e:"Dommages : répartition. Personnes : capitalisation."},
    {q:"Quelle technique de gestion s'applique à l'assurance de personnes ?", o:["La capitalisation","La répartition","La mutualité seule","La coassurance"], e:"Personnes : capitalisation."}
  ]
};

CONTENU.a6 = {
  essentiel: [
    "L'assurance est encadrée par plusieurs textes dont l'objectif commun est de protéger le consommateur.",
    "Avant le contrat : information sur le prix et les garanties, proposition (questionnaire), déclaration du souscripteur.",
    "À la signature : conditions générales (CG), document d'information normalisé (DIN), lettre de devoir de conseil (LDC).",
    "Le risque doit être réel, futur, incertain et licite. Le contrat est consensuel, synallagmatique, aléatoire et de bonne foi.",
    "Après un changement de situation, l'assureur propose un avenant, une nouvelle proposition, ou résilie."
  ],
  sections: [
    {t:"Les textes qui encadrent l'assurance", h:`
      <ul><li>Le <b>Code des assurances</b>.</li>
      <li>Le <b>Code civil</b> et le <b>Code de la consommation</b>.</li>
      <li>La <b>loi Badinter</b> (indemnisation des victimes d'accidents de la circulation).</li>
      <li>La <b>loi Évin</b> (protection des assurés en santé et prévoyance).</li>
      <li>La <b>loi Informatique et Libertés</b> (protection des données personnelles).</li>
      <li>La <b>DDA</b>, directive sur la distribution d'assurances.</li></ul>
      <p class="note">Objectif commun : protéger le consommateur, c'est-à-dire l'assuré.</p>`},
    {t:"La phase précontractuelle", h:`
      <p>Ce sont les échanges entre l'assureur et le futur assuré avant l'accord. Trois éléments sont vérifiés :</p>
      <ul><li>l'<b>information précontractuelle</b> : une fiche sur le prix et les garanties ;</li>
      <li>la <b>proposition d'assurance</b> : un questionnaire qui permet à l'assureur d'apprécier le risque ;</li>
      <li>la <b>déclaration</b> : le souscripteur décrit l'objet de la garantie et fournit les éléments demandés.</li></ul>
      <p>Deux contraintes : le proposant doit fournir les éléments nécessaires (<b>devoir d'information du proposant</b>), et l'assureur doit informer et conseiller (<b>devoir de conseil de l'assureur</b>).</p>`},
    {t:"La phase contractuelle", h:`
      <p>Elle se matérialise par la signature du contrat et la remise de trois documents :</p>
      <table><tr><th>Sigle</th><th>Document</th></tr>
      <tr><td>CG</td><td>Conditions générales</td></tr>
      <tr><td>DIN</td><td>Document d'information normalisé</td></tr>
      <tr><td>LDC</td><td>Lettre de devoir de conseil</td></tr></table>
      <p>Le contrat est généralement souscrit pour <b>un an</b> et se renouvelle par <b>tacite reconduction</b>.</p>`},
    {t:"Les caractères du risque et du contrat", h:`
      <p>Le risque doit être <b>réel, futur, incertain et licite</b> (licite : autorisé par la loi).</p>
      <table><tr><th>Le contrat est…</th><th>Cela veut dire</th></tr>
      <tr><td>Consensuel</td><td>Il repose sur le consentement des parties</td></tr>
      <tr><td>Synallagmatique</td><td>Il crée des obligations réciproques entre assureur et souscripteur</td></tr>
      <tr><td>Aléatoire</td><td>La prestation dépend d'un événement incertain, futur, indépendant de la volonté de l'assuré</td></tr>
      <tr><td>De bonne foi</td><td>Chaque partie doit être loyale et sincère</td></tr></table>`},
    {t:"Le changement de situation", h:`
      <p>Le souscripteur doit déclarer tout changement de situation. L'assureur réagit de trois façons possibles : <b>un avenant</b>, <b>une nouvelle proposition</b> ou <b>la résiliation</b>.</p>`}
  ],
  chiffres: [
    ["Objectif du cadre juridique","Protéger le consommateur"],
    ["Les 3 documents remis à la signature","CG, DIN, LDC"],
    ["Durée habituelle d'un contrat","1 an, renouvelé par tacite reconduction"],
    ["Caractères du risque","Réel, futur, incertain, licite"],
    ["Caractères du contrat","Consensuel, synallagmatique, aléatoire, de bonne foi"],
    ["Réactions possibles à un changement de situation","Avenant, nouvelle proposition, résiliation"]
  ],
  qcm: [
    {q:"Quel est l'objectif commun des textes qui encadrent l'assurance (Code des assurances, Code de la consommation, loi Évin…) ?", o:["Protéger le consommateur","Garantir les bénéfices des assureurs","Fixer le prix des contrats","Limiter le nombre d'assureurs"], e:"L'ensemble du cadre juridique vise à protéger l'assuré."},
    {q:"Lequel de ces textes ne fait PAS partie du cadre juridique de l'assurance présenté en formation ?", o:["Le Code de la route","Le Code des assurances","La loi Badinter","La loi Informatique et Libertés"], e:"Les textes cités : Code des assurances, Code civil, Code de la consommation, lois Badinter, Évin, Informatique et Libertés, et la DDA."},
    {q:"Que signifie le sigle DDA ?", o:["Directive sur la distribution d'assurances","Déclaration de dommages assurés","Document de demande d'adhésion","Délai de déclaration d'accident"], e:"La DDA encadre la distribution des produits d'assurance."},
    {q:"Quels sont les trois éléments vérifiés pendant la phase précontractuelle ?", o:["L'information précontractuelle, la proposition d'assurance et la déclaration","Les CG, le DIN et la LDC","L'avenant, la résiliation et la nouvelle proposition","La cotisation, le sinistre et l'indemnité"], e:"Fiche prix et garanties, questionnaire, déclaration du souscripteur."},
    {q:"Pendant la phase précontractuelle, quelle obligation pèse sur l'assureur ?", o:["Un devoir de conseil : informer et conseiller le proposant","Verser une indemnité","Accepter tous les risques","Fixer la cotisation la plus basse possible"], e:"L'assureur a un devoir de conseil ; le proposant, un devoir d'information."},
    {q:"Pendant la phase précontractuelle, quelle obligation pèse sur le futur assuré ?", o:["Fournir les éléments nécessaires à l'appréciation du risque","Payer un an de cotisation d'avance","Conseiller l'assureur","Signer une lettre de résiliation"], e:"C'est le devoir d'information du proposant."},
    {q:"Quels documents l'assureur remet-il à la signature du contrat ?", o:["Les conditions générales, le document d'information normalisé et la lettre de devoir de conseil","Le relevé d'information, l'avis d'échéance et le mandat","La carte Vitale, l'attestation et le RIB","Le devis, la facture et le reçu"], e:"CG, DIN et LDC."},
    {q:"Pour quelle durée un contrat d'assurance est-il généralement souscrit ?", o:["Un an, renouvelé par tacite reconduction","Cinq ans, sans renouvellement","Un mois, renouvelé sur demande","À vie, sans possibilité de résiliation"], e:"Un an, puis tacite reconduction d'année en année."},
    {q:"Quels caractères doit présenter le risque couvert par un contrat d'assurance ?", o:["Réel, futur, incertain et licite","Certain, passé et volontaire","Fréquent, coûteux et illimité","Connu, daté et prévisible"], e:"Licite signifie autorisé par la loi."},
    {q:"Que signifie qu'un contrat d'assurance est synallagmatique ?", o:["Il crée des obligations réciproques entre les parties","Il repose sur un événement incertain","Il est signé devant notaire","Il ne peut jamais être résilié"], e:"Synallagmatique = bilatéral : chacun s'engage envers l'autre."},
    {q:"Que signifie qu'un contrat d'assurance est consensuel ?", o:["Il repose sur le consentement des parties","Il est obligatoire pour tous","Il est identique pour tous les clients","Il est rédigé par l'assuré"], e:"Le contrat se forme par l'accord de l'assureur et du souscripteur."},
    {q:"Pourquoi dit-on que le contrat d'assurance est aléatoire ?", o:["Sa prestation dépend d'un événement incertain, futur et indépendant de la volonté de l'assuré","Son prix est tiré au sort","L'assureur peut refuser de payer sans motif","Il peut être modifié à tout moment"], e:"On ne sait pas à la signature qui sera gagnant ou perdant."},
    {q:"Un souscripteur déclare un changement de situation. Quelles sont les trois réactions possibles de l'assureur ?", o:["Un avenant, une nouvelle proposition ou la résiliation","Une amende, un rappel ou une suspension","Un remboursement, un avoir ou un refus","Aucune : le contrat ne change jamais"], e:"Avenant, nouvelle proposition ou résiliation."}
  ]
};

CONTENU.a7 = {
  essentiel: [
    "Le souscripteur doit payer ses cotisations et déclarer ses sinistres dans les délais.",
    "L'assureur doit émettre un avis d'échéance et payer la prestation due.",
    "Fausse déclaration volontaire : le contrat est annulé.",
    "Fausse déclaration involontaire découverte avant sinistre : modification de la cotisation ou résiliation.",
    "Fausse déclaration involontaire découverte après sinistre : règle proportionnelle, indemnité = dommages × prime payée / prime due."
  ],
  sections: [
    {t:"Les obligations des parties", h:`
      <table><tr><th>Souscripteur</th><th>Assureur</th></tr>
      <tr><td>Payer ses cotisations</td><td>Émettre un avis d'échéance</td></tr>
      <tr><td>Déclarer le sinistre dans un délai précis</td><td>Payer la prestation due</td></tr>
      <tr><td>Déclarer tout changement de situation</td><td>Informer et conseiller</td></tr></table>`},
    {t:"Les sanctions de la fausse déclaration", h:`
      <table><tr><th>Situation</th><th>Sanction</th></tr>
      <tr><td>Fausse déclaration volontaire</td><td>Le contrat est annulé</td></tr>
      <tr><td>Fausse déclaration involontaire, découverte avant sinistre</td><td>Modification de la cotisation ou résiliation du contrat</td></tr>
      <tr><td>Fausse déclaration involontaire, découverte après sinistre</td><td>Application de la règle proportionnelle</td></tr></table>
      <p class="note">D'où l'importance de la qualité des déclarations à la souscription.</p>`},
    {t:"La règle proportionnelle", h:`
      <p><b>Indemnité versée = montant des dommages × prime payée / prime qui aurait dû être payée</b></p>
      <p>Exemple : un sinistre de 10 000 €. Le client payait 300 € au lieu des 400 € qu'il aurait dû payer s'il avait bien déclaré son risque. Indemnité : 10 000 × 300 / 400 = 7 500 €.</p>`}
  ],
  chiffres: [
    ["Obligations du souscripteur","Payer ses cotisations, déclarer ses sinistres dans les délais"],
    ["Obligations de l'assureur","Émettre un avis d'échéance, payer la prestation due"],
    ["Fausse déclaration volontaire","Contrat annulé"],
    ["Fausse déclaration involontaire avant sinistre","Cotisation modifiée ou résiliation"],
    ["Fausse déclaration involontaire après sinistre","Règle proportionnelle"],
    ["Formule de la règle proportionnelle","Dommages × prime payée / prime due"]
  ],
  qcm: [
    {q:"Quelles sont les deux obligations principales du souscripteur ?", o:["Payer ses cotisations et déclarer ses sinistres dans les délais","Émettre un avis d'échéance et payer la prestation","Conseiller l'assureur et fixer le tarif","Résilier chaque année et renégocier"], e:"Payer et déclarer dans les délais (et signaler tout changement de situation)."},
    {q:"Quelles sont les deux obligations principales de l'assureur ?", o:["Émettre un avis d'échéance et payer la prestation due","Payer les cotisations et déclarer les sinistres","Accepter tous les risques et ne jamais résilier","Rembourser toujours les frais réels"], e:"Avis d'échéance et paiement de la prestation."},
    {q:"Quelle est la sanction d'une fausse déclaration volontaire du souscripteur ?", o:["Le contrat est annulé","La cotisation est augmentée","La règle proportionnelle s'applique","Aucune sanction"], e:"La fausse déclaration volontaire entraîne la nullité du contrat."},
    {q:"Une fausse déclaration involontaire est découverte avant tout sinistre. Que peut faire l'assureur ?", o:["Modifier la cotisation ou résilier le contrat","Annuler le contrat depuis l'origine","Appliquer la règle proportionnelle","Refuser tout sinistre futur"], e:"Avant sinistre : ajustement de la cotisation ou résiliation."},
    {q:"Une fausse déclaration involontaire est découverte après un sinistre. Quelle sanction s'applique ?", o:["La règle proportionnelle","L'annulation du contrat","Le refus total d'indemnisation","Aucune sanction"], e:"Après sinistre : l'indemnité est réduite par la règle proportionnelle."},
    {q:"Quelle est la formule de la règle proportionnelle ?", o:["Montant des dommages × prime payée / prime qui aurait dû être payée","Montant des dommages × prime due / prime payée","Montant des dommages − prime payée","Prime payée × 2"], e:"L'indemnité est réduite dans la proportion de la prime réellement payée."},
    {q:"Un sinistre s'élève à 10 000 €. Le client payait 300 € au lieu des 400 € dus, à cause d'une erreur involontaire de déclaration. Quelle indemnité reçoit-il ?", o:["7 500 €","10 000 €","3 000 €","13 333 €"], e:"10 000 × 300 / 400 = 7 500 €."},
    {q:"Un sinistre s'élève à 6 000 €. Le client payait 500 € au lieu des 600 € dus, à cause d'une erreur involontaire de déclaration. Quelle indemnité reçoit-il ?", o:["5 000 €","6 000 €","5 500 €","7 200 €"], e:"6 000 × 500 / 600 = 5 000 €."},
    {q:"Pourquoi la qualité des déclarations à la souscription est-elle si importante ?", o:["Une erreur peut réduire l'indemnité, voire annuler le contrat","Elle ne sert qu'aux statistiques","Elle fixe la commission du conseiller","Elle n'a aucune conséquence"], e:"Règle proportionnelle ou nullité : une mauvaise déclaration coûte cher au client."}
  ]
};

CONTENU.a8 = {
  essentiel: [
    "Règle générale : 10 jours après l'échéance pour payer, puis une mise en demeure donne 30 jours.",
    "Après ces 30 jours, les garanties sont suspendues ; sans paiement 10 jours plus tard, le contrat est résilié et la somme reste due.",
    "Procédure interne, client non prélevé : délai de 30 jours, deux rappels, puis proposition de mise en demeure à J+70.",
    "Client prélevé : 1er rejet étalé sur les mensualités ; 2 rejets en 3 mois = arrêt des prélèvements et proposition de mise en demeure.",
    "Après la mise en demeure : suspension à +40 jours, résiliation 10 jours plus tard, puis contentieux. Les garanties reprennent le lendemain midi d'un paiement intégral."
  ],
  sections: [
    {t:"La règle générale", h:`
      <ul><li>L'assuré doit payer aux dates convenues et dispose de <b>10 jours</b> après l'échéance.</li>
      <li>Sans paiement, l'assureur envoie une <b>lettre de mise en demeure</b> qui donne <b>30 jours</b> pour régler.</li>
      <li>Après ces 30 jours, les <b>garanties sont suspendues</b>.</li>
      <li>Paiement dans les 10 jours suivants : la garantie reprend le lendemain du règlement. Sinon, le contrat est <b>résilié</b>, mais la somme reste due.</li></ul>`},
    {t:"La procédure interne : client non prélevé", h:`
      <p>Exemple avec une échéance au 01/01 :</p>
      <table><tr><th>Date</th><th>Étape</th></tr>
      <tr><td>01/01</td><td>Appel de cotisation, délai de paiement de 30 jours</td></tr>
      <tr><td>10/02</td><td>1er rappel (10 jours après la fin du délai)</td></tr>
      <tr><td>25/02</td><td>2e et dernier rappel (15 jours plus tard)</td></tr>
      <tr><td>10/03</td><td>Proposition de mise en demeure (PMED), 15 jours plus tard, soit J+70</td></tr></table>
      <p>Jusqu'à J+70, tout est automatique. Ensuite, un gestionnaire prend la main : prise de contact éventuelle avec le client, puis mise en demeure.</p>`},
    {t:"Client en prélèvement", h:`
      <ul><li>Prélèvement mensuel : <b>1 %</b> de frais de prélèvement.</li>
      <li>Premier rejet : il est <b>étalé</b> sur les mensualités restantes.</li>
      <li><b>Deux rejets en 3 mois</b> (même non consécutifs) : arrêt des prélèvements et proposition de mise en demeure.</li></ul>
      <p class="note">À partir de la proposition de mise en demeure, le conseiller ne fait plus aucune démarche commerciale tant que l'impayé n'est pas régularisé.</p>`},
    {t:"Après la mise en demeure (MED)", h:`
      <table><tr><th>Moment</th><th>Étape</th></tr>
      <tr><td>MED + 28 jours</td><td>Avis de suspension</td></tr>
      <tr><td>MED + 38 jours</td><td>Avis de résiliation</td></tr>
      <tr><td>MED + 40 jours</td><td>Suspension des garanties</td></tr>
      <tr><td>10 jours plus tard</td><td>Résiliation, puis recouvrement contentieux</td></tr></table>
      <ul><li>Jusqu'à la suspension, le client peut contacter l'agence, mais les accords de paiement se voient avec le gestionnaire.</li>
      <li>Garanties suspendues : elles reprennent le <b>lendemain midi</b> de l'encaissement, en cas de règlement <b>intégral</b>.</li>
      <li>Une cotisation résiliée pour non-paiement reste <b>due intégralement</b>.</li>
      <li>Reprendre un client après un contentieux est interdit sans dérogation.</li></ul>
      <p class="verif">À noter : la règle générale parle de 30 jours entre la mise en demeure et la suspension, la procédure interne de 40 jours.</p>`}
  ],
  chiffres: [
    ["Délai de paiement après l'échéance (règle générale)","10 jours"],
    ["Délai donné par la mise en demeure (règle générale)","30 jours"],
    ["Délai de paiement de l'appel de cotisation","30 jours"],
    ["Proposition de mise en demeure, client non prélevé","J+70 après l'échéance"],
    ["Frais de prélèvement mensuel","1 %"],
    ["Client prélevé : déclenchement de la mise en demeure","2 rejets en 3 mois"],
    ["Avis de suspension / avis de résiliation","MED + 28 jours / MED + 38 jours"],
    ["Suspension puis résiliation","MED + 40 jours, puis 10 jours"],
    ["Reprise des garanties après paiement intégral","Le lendemain midi"]
  ],
  qcm: [
    {q:"Selon la règle générale, de combien de jours l'assuré dispose-t-il après la date d'échéance pour payer sa cotisation ?", o:["10 jours","30 jours","15 jours","40 jours"], e:"10 jours après l'échéance, puis la mise en demeure."},
    {q:"Selon la règle générale, quel délai la lettre de mise en demeure donne-t-elle à l'assuré pour régler sa cotisation ?", o:["30 jours","10 jours","15 jours","70 jours"], e:"La mise en demeure laisse 30 jours ; ensuite les garanties sont suspendues."},
    {q:"Un contrat est résilié pour non-paiement. Que devient la cotisation impayée ?", o:["Elle reste due intégralement","Elle est annulée","Elle est réduite de moitié","Elle est remboursée"], e:"Même résilié, le contrat laisse la somme due."},
    {q:"Dans la procédure interne, à combien de jours après l'échéance un client non prélevé est-il proposé à la mise en demeure ?", o:["J+70","J+30","J+40","J+100"], e:"30 jours de délai, 1er rappel à +10 j, 2e rappel à +15 j, PMED à +15 j : J+70."},
    {q:"Échéance au 01/01, client non prélevé. À quelle date intervient le 1er rappel ?", o:["Le 10/02","Le 01/02","Le 25/02","Le 10/03"], e:"Le délai de 30 jours court jusqu'au 01/02 ; le 1er rappel arrive 10 jours après, le 10/02."},
    {q:"Échéance au 01/01, client non prélevé. À quelle date intervient la proposition de mise en demeure ?", o:["Le 10/03","Le 25/02","Le 01/02","Le 01/04"], e:"2e rappel le 25/02, PMED 15 jours plus tard, le 10/03."},
    {q:"Un client en prélèvement mensuel a un premier prélèvement rejeté. Que se passe-t-il ?", o:["Le montant est étalé sur les mensualités restantes","Son contrat est immédiatement résilié","Il est mis en demeure","Ses prélèvements sont arrêtés"], e:"Le premier rejet est étalé sur les mensualités suivantes."},
    {q:"Qu'est-ce qui déclenche l'arrêt des prélèvements et la proposition de mise en demeure pour un client prélevé ?", o:["Deux rejets en 3 mois","Un seul rejet","Trois rejets dans l'année","Un retard de 10 jours"], e:"Deux rejets sur 3 mois, même non consécutifs."},
    {q:"Quels sont les frais d'un paiement de la cotisation par prélèvement mensuel ?", o:["1 %","3 %","5 %","Aucuns frais"], e:"Le prélèvement mensuel entraîne 1 % de frais."},
    {q:"Un client a été proposé à la mise en demeure. Que doit faire le conseiller sur le plan commercial ?", o:["Ne plus faire aucune démarche commerciale jusqu'à la régularisation","Lui proposer un nouveau contrat","Lui accorder une remise","Résilier lui-même le contrat"], e:"Plus aucune démarche commerciale tant que l'impayé n'est pas réglé."},
    {q:"Dans la procédure interne, combien de jours après la mise en demeure les garanties sont-elles suspendues ?", o:["40 jours","30 jours","28 jours","10 jours"], e:"Avis de suspension à MED + 28 j, suspension à MED + 40 j."},
    {q:"Dans la procédure interne, combien de jours après la suspension des garanties intervient la résiliation ?", o:["10 jours","30 jours","40 jours","2 mois"], e:"Résiliation 10 jours après la suspension, puis recouvrement contentieux."},
    {q:"Un client dont les garanties sont suspendues paie l'intégralité de sa dette. Quand ses garanties reprennent-elles ?", o:["Le lendemain midi de l'encaissement","Immédiatement","À la prochaine échéance","Un mois plus tard"], e:"Remise en vigueur le lendemain midi de l'encaissement, en cas de règlement intégral."},
    {q:"Peut-on reprendre comme client une personne passée au contentieux ?", o:["Non, pas sans dérogation","Oui, sans condition","Oui, après un an","Oui, s'il paie d'avance"], e:"La reprise d'un client après contentieux est interdite sans dérogation."}
  ]
};

CONTENU.a9 = {
  essentiel: [
    "Résiliation à l'échéance : contrat d'au moins un an, préavis de 2 mois, ouverte à l'assuré comme à l'assureur.",
    "Loi Chatel (2005) : 20 jours pour résilier après l'envoi de l'avis d'échéance.",
    "Résiliation infra-annuelle (RIA, loi Hamon) : à tout moment après 12 mois, effet 1 mois après réception de la demande.",
    "RIA : auto et habitation depuis 2015, santé depuis fin 2020, accidents de la vie et protection juridique depuis le 01/07/2023.",
    "Avec une RC obligatoire (auto, risques locatifs), seul le nouvel assureur peut demander la résiliation, en recommandé, mandaté par l'assuré."
  ],
  sections: [
    {t:"Les motifs de fin de contrat", h:`
      <ul><li>Préavis contractuel (envoi papier ou électronique), non-paiement des cotisations, résiliation après sinistre, durée du contrat, facultés exceptionnelles.</li></ul>
      <table><tr><th>Faculté exceptionnelle de l'assureur</th><th>Faculté exceptionnelle de l'assuré</th></tr>
      <tr><td>Non-paiement des cotisations</td><td>Révision excessive et injustifiée du tarif</td></tr>
      <tr><td>Aggravation du risque</td><td>Résiliation par l'assureur d'un autre de ses contrats</td></tr>
      <tr><td>Déclaration inexacte</td><td>Transfert de propriété (vente)</td></tr>
      <tr><td>Après sinistre</td><td></td></tr>
      <tr><td>Transfert de propriété (vente)</td><td></td></tr></table>`},
    {t:"Résiliation à l'échéance et loi Chatel", h:`
      <table><tr><th></th><th>À l'échéance</th><th>Loi Chatel</th></tr>
      <tr><td>Pour qui</td><td>Assuré et assureur, risques privés et professionnels</td><td>Assuré personne physique, risques de la vie privée (y compris usage mixte)</td></tr>
      <tr><td>Condition</td><td>Contrat d'au moins 1 an</td><td>Contrat à tacite reconduction</td></tr>
      <tr><td>Délai</td><td>Préavis de 2 mois minimum avant l'échéance</td><td>20 jours après l'envoi de l'avis d'échéance (cachet de la Poste)</td></tr>
      <tr><td>Exemple</td><td>Échéance au 01/01 : demande avant le 31/10</td><td>Échéance au 01/04, avis envoyé le 05/03 : demande au plus tard le 25/03</td></tr></table>
      <p class="note">Loi Chatel : si l'avis d'échéance arrive après la date d'échéance, le client peut résilier à tout moment. Conseiller de garder l'enveloppe ou le mail.</p>`},
    {t:"La résiliation infra-annuelle (RIA)", h:`
      <p>Issue de la loi Hamon (2014), elle permet de résilier <b>à tout moment après 12 mois</b> de contrat. Elle concerne les contrats annuels à tacite reconduction des personnes physiques, hors activité professionnelle.</p>
      <table><tr><th>Depuis</th><th>Contrats</th></tr>
      <tr><td>2015</td><td>Habitation, auto, deux et trois-roues</td></tr>
      <tr><td>Fin 2020</td><td>Santé, individuelle et collective</td></tr>
      <tr><td>01/07/2023</td><td>Accidents de la vie, protection juridique, animaux, loyers impayés, ski, voyage…</td></tr></table>
      <p><b>Exclus</b> : contrats temporaires, risques exclusivement professionnels, contrats de personnes morales (sauf santé), auto à usage exclusivement professionnel (taxi, ambulance…), engins non motorisés (vélo, trottinette), prévoyance, dépendance, construction, scolaire, chasse, plaisance.</p>`},
    {t:"Calculer la date de résiliation (RIA)", h:`
      <ul><li><b>Demande envoyée par l'assuré</b> : date de réception + 1 mois. Reçue le 12/04 : résilié le 12/05. Reçue le 31/01 : résilié le 28/02 (ou 29/02).</li>
      <li><b>Demande envoyée par le nouvel assureur</b> : réception présumée le lendemain de l'envoi, donc date d'envoi + 1 jour + 1 mois. Tolérance de ± 3 jours entre assureurs.</li></ul>
      <p>La résiliation prend effet à <b>23 h 59</b> ; le nouveau contrat démarre le lendemain à 0 h.</p>`},
    {t:"Qui demande la résiliation ?", h:`
      <ul><li><b>Contrat avec RC obligatoire</b> (RC auto, RC des risques locatifs) : seul le <b>nouvel assureur</b> peut la demander, en recommandé (électronique ou postal), après avoir été mandaté par l'assuré. Deux documents : le mandat signé par l'assuré et la demande de résiliation. Cela garantit la continuité de couverture.</li>
      <li><b>Autres contrats</b> : 3 possibilités pour l'assuré. Laisser le nouvel assureur s'en charger, écrire lui-même (lettre simple ou mail), ou utiliser le formulaire en ligne des assureurs (depuis le 1er juin 2023).</li></ul>
      <p class="note">Toujours proposer le service d'accompagnement à la résiliation, et toujours vérifier l'identité du souscripteur chez le concurrent.</p>
      <p>Une modification de contrat ne doit pas faire perdre l'ancienneté. Si l'assureur remplace un contrat par un nouveau produit pour le même risque, il ne peut pas refuser une RIA dans l'année au motif que le nouveau contrat a moins de 12 mois.</p>`}
  ],
  chiffres: [
    ["Préavis de résiliation à l'échéance","2 mois minimum"],
    ["Loi Chatel : délai après l'envoi de l'avis d'échéance","20 jours"],
    ["Année de la loi Chatel","2005"],
    ["RIA : ancienneté minimale du contrat","12 mois"],
    ["RIA : délai d'effet","1 mois après réception"],
    ["RIA santé depuis","Fin 2020"],
    ["RIA accidents de la vie et protection juridique depuis","01/07/2023"],
    ["Tolérance entre assureurs sur la date","± 3 jours"],
    ["Heure d'effet de la résiliation","23 h 59"],
    ["Formulaire de résiliation en ligne depuis","1er juin 2023"]
  ],
  qcm: [
    {q:"Quelles sont les conditions de la résiliation à l'échéance ?", o:["Un contrat d'au moins un an et un préavis de 2 mois minimum","Un contrat de 6 mois et un préavis de 20 jours","Un contrat de 12 mois et un préavis d'un mois","Aucune condition"], e:"Contrat ≥ 1 an, préavis de 2 mois, droit ouvert à l'assuré et à l'assureur."},
    {q:"Pour un contrat dont l'échéance est le 01/01, jusqu'à quand le client peut-il demander une résiliation à l'échéance ?", o:["Jusqu'au 31/10","Jusqu'au 30/11","Jusqu'au 15/12","Jusqu'au 31/12"], e:"Il faut respecter un préavis de 2 mois : avant le 31/10."},
    {q:"Que permet la loi Chatel ?", o:["Résilier à l'échéance dans les 20 jours suivant l'envoi de l'avis d'échéance","Résilier à tout moment après 12 mois","Résilier sans préavis après un sinistre","Résilier uniquement les contrats professionnels"], e:"Loi Chatel (2005) : 20 jours après l'envoi de l'avis d'échéance, cachet de la Poste faisant foi."},
    {q:"L'avis d'échéance d'un contrat au 01/04 a été envoyé le 05/03. Avec la loi Chatel, jusqu'à quand le client peut-il demander la résiliation ?", o:["Le 25/03","Le 01/04","Le 15/03","Le 05/04"], e:"05/03 + 20 jours = 25/03."},
    {q:"L'avis d'échéance arrive chez le client après la date d'échéance du contrat. Que prévoit la loi Chatel ?", o:["Le client peut résilier à tout moment","Le client ne peut plus résilier avant un an","Le contrat est automatiquement résilié","Le client doit payer une pénalité"], e:"Si l'avis arrive après l'échéance, la résiliation est possible à tout moment."},
    {q:"Après combien de temps de contrat la résiliation infra-annuelle (RIA) est-elle possible ?", o:["12 mois","6 mois","2 ans","Dès la souscription"], e:"La RIA s'ouvre après 12 mois effectifs à compter de la première souscription."},
    {q:"Depuis quand les contrats santé peuvent-ils être résiliés à tout moment après un an (RIA) ?", o:["Depuis fin 2020","Depuis 2015","Depuis le 01/07/2023","Depuis 2005"], e:"Auto et habitation depuis 2015, santé depuis fin 2020, accidents de la vie et protection juridique depuis le 01/07/2023."},
    {q:"Depuis quand une garantie accidents de la vie ou une protection juridique peut-elle être résiliée à tout moment après un an ?", o:["Depuis le 01/07/2023","Depuis fin 2020","Depuis 2015","Depuis 2014"], e:"La RIA s'étend à ces contrats depuis le 1er juillet 2023."},
    {q:"Lequel de ces contrats est exclu de la résiliation infra-annuelle ?", o:["Un contrat de prévoyance (invalidité, décès)","Une assurance habitation","Une complémentaire santé","Une assurance auto d'un particulier"], e:"Prévoyance, dépendance, construction, scolaire, chasse, plaisance, risques professionnels… sont exclus."},
    {q:"Un assuré envoie lui-même sa demande de résiliation infra-annuelle, reçue le 12/04. À quelle date le contrat est-il résilié ?", o:["Le 12/05","Le 13/05","Le 12/04","Le 01/05"], e:"Date de réception + 1 mois."},
    {q:"Un assuré envoie lui-même sa demande de résiliation infra-annuelle, reçue le 31/01. À quelle date le contrat est-il résilié ?", o:["Le 28/02 (ou le 29/02 selon les années)","Le 01/03","Le 31/01","Le 03/03"], e:"Un mois après le 31/01 : le dernier jour de février."},
    {q:"Le nouvel assureur envoie la demande de résiliation infra-annuelle le 12/04. Quelle date de résiliation propose-t-il selon la loi ?", o:["Le 13/05","Le 12/05","Le 15/05","Le 12/04"], e:"Réception présumée le lendemain : envoi + 1 jour + 1 mois = 13/05."},
    {q:"Quelle tolérance les assureurs se sont-ils accordée sur la date de résiliation proposée par le nouvel assureur ?", o:["Plus ou moins 3 jours","Plus ou moins 10 jours","Plus ou moins 1 mois","Aucune"], e:"L'engagement professionnel entre assureurs tolère un écart de ± 3 jours."},
    {q:"À quelle heure une résiliation prend-elle effet le jour prévu ?", o:["À 23 h 59","À minuit le jour précédent","À midi","À 8 h"], e:"Le risque est couvert jusqu'à 23 h 59 ; le nouveau contrat démarre le lendemain à 0 h."},
    {q:"Pour un contrat avec une responsabilité civile obligatoire (auto, risques locatifs), qui peut demander la résiliation infra-annuelle ?", o:["Seul le nouvel assureur, en recommandé, mandaté par l'assuré","L'assuré lui-même par mail","L'ancien assureur","Le conseiller de l'ancien assureur"], e:"Cela garantit la continuité de couverture entre les deux contrats."},
    {q:"Hors contrats à responsabilité civile obligatoire, comment un assuré peut-il demander une résiliation infra-annuelle ?", o:["Par le nouvel assureur, par lettre simple ou mail, ou par le formulaire en ligne","Uniquement par lettre recommandée","Uniquement en agence","Uniquement par le nouvel assureur"], e:"3 possibilités, le formulaire en ligne existant depuis le 1er juin 2023."},
    {q:"Que doit toujours faire le conseiller lorsqu'il reprend le contrat d'un client assuré chez un concurrent ?", o:["Proposer le service d'accompagnement à la résiliation et vérifier l'identité du souscripteur chez le concurrent","Demander au client de résilier seul","Attendre l'échéance annuelle","Envoyer la résiliation sans mandat"], e:"Accompagnement systématique et vérification du souscripteur."}
  ]
};
