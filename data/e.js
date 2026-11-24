/* Partie E – Environnement interne.
   Convention : dans chaque question, la PREMIÈRE proposition est la bonne ; l'appli mélange à l'affichage.
   Chaque énoncé doit se comprendre seul (les questions sont tirées au hasard) : jamais « Et… », « Même… » ni phrase à compléter. */
window.CONTENU = window.CONTENU || {};

CONTENU.e1 = {
  essentiel: [
    "La caisse régionale compte 173 agences sur 12 départements ; chaque caisse régionale est indépendante.",
    "Le client est rattaché à une caisse locale et à une agence selon son adresse.",
    "Organisation : RDD, puis RDS, puis conseillers ; environ 12 conseillers par secteur et 3 secteurs par département.",
    "Le client n'appartient pas au conseiller : le portefeuille est une responsabilité de suivi.",
    "Prospection : 20 rendez-vous prospects par semaine, au moins 2 devis par entretien. Le multi-équipement fidélise."
  ],
  sections: [
    {t:"Le réseau", h:`
      <ul><li><b>173 agences</b> réparties sur <b>12 départements</b>.</li>
      <li>Chaque caisse régionale est <b>indépendante</b>. Ses tarifs dépendent notamment de la sinistralité et des résultats techniques.</li>
      <li>Le client est rattaché à une <b>caisse locale</b> et à une <b>agence</b> selon son adresse. Une agence peut regrouper plusieurs caisses locales.</li>
      <li>Les clients sont segmentés par catégorie socioprofessionnelle (CSP).</li></ul>`},
    {t:"L'organisation managériale et les métiers", h:`
      <p>Ligne managériale : <b>RDD → RDS → conseillers</b>. Environ <b>12 conseillers par secteur</b> et <b>3 secteurs par département</b>.</p>
      <p>Métiers : CC Particuliers, ACPS, Agricole, CCPI, ATC, CGP, chargés de clientèle collectivités et entreprises.</p>
      <p>Services supports : 3C, ADM, ACP, AS, Agence Vie, AVAD / VAD, Efficience commerciale, SVP, Support technique.</p>`},
    {t:"Portefeuille, prospection, fidélisation", h:`
      <ul><li>Le client <b>n'appartient pas</b> au conseiller : le portefeuille représente une responsabilité de suivi.</li>
      <li>Prospection : la cellule <b>3C</b>, basée à Dijon. Objectif de <b>20 rendez-vous prospects par semaine</b>, et au minimum <b>2 devis par entretien</b>.</li>
      <li>Le <b>multi-équipement</b> augmente la fidélité du client : moins de résiliations et une meilleure rentabilité.</li></ul>`},
    {t:"Rémunération et cap", h:`
      <ul><li><b>Prime mensuelle</b> liée aux objectifs.</li>
      <li><b>Prime Solde</b> basée sur le gain net de sociétaires.</li></ul>
      <p>Le <b>PRC 2025</b> (Programme Relation Client 2025) a pour objectif de faire de l'entreprise le champion de la relation client.</p>
      <p class="note">À retenir pour les outils : COMET pour les produits, REFCO pour la méthode commerciale.</p>`}
  ],
  chiffres: [
    ["Nombre d'agences","173"],
    ["Nombre de départements couverts","12"],
    ["Conseillers par secteur","Environ 12"],
    ["Secteurs par département","Environ 3"],
    ["Rendez-vous prospects par semaine","20"],
    ["Devis minimum par entretien","2"],
    ["Ville de la cellule de prospection 3C","Dijon"],
    ["Prime Solde","Basée sur le gain net de sociétaires"],
    ["PRC 2025","Programme Relation Client 2025"]
  ],
  qcm: [
    {q:"Combien d'agences compte la caisse régionale, et sur combien de départements ?", o:["173 agences sur 12 départements","120 agences sur 10 départements","173 agences sur 8 départements","250 agences sur 12 départements"], e:"173 agences réparties sur 12 départements."},
    {q:"Comment un client est-il rattaché à une caisse locale et à une agence ?", o:["Selon son adresse","Selon son âge","Selon le conseiller qui l'a signé","Selon le contrat qu'il détient"], e:"Le rattachement se fait selon l'adresse du client."},
    {q:"Une agence peut-elle regrouper plusieurs caisses locales ?", o:["Oui","Non, une agence correspond toujours à une seule caisse locale","Seulement en zone rurale","Seulement pour les clients agricoles"], e:"Une agence peut regrouper plusieurs caisses locales."},
    {q:"De quoi dépendent notamment les tarifs d'une caisse régionale ?", o:["De la sinistralité et des résultats techniques","Du nombre de conseillers","Des tarifs fixés par l'État","Uniquement de l'âge des clients"], e:"Chaque caisse régionale est indépendante ; ses tarifs dépendent notamment de la sinistralité et des résultats techniques."},
    {q:"Quelle est la ligne managériale du réseau commercial ?", o:["RDD, puis RDS, puis conseillers","RDS, puis RDD, puis conseillers","Conseillers, puis RDD, puis RDS","Directeur d'agence, puis CGP"], e:"RDD → RDS → conseillers."},
    {q:"Combien de conseillers compte environ un secteur ?", o:["Environ 12","Environ 5","Environ 30","Environ 3"], e:"Environ 12 conseillers par secteur, et environ 3 secteurs par département."},
    {q:"Combien de secteurs compte environ un département ?", o:["Environ 3","Environ 12","Environ 1","Environ 10"], e:"Environ 3 secteurs par département."},
    {q:"À qui appartient le client suivi par un conseiller ?", o:["Pas au conseiller : son portefeuille est une responsabilité de suivi","Au conseiller qui l'a signé","Au directeur d'agence","À la cellule de prospection"], e:"Le client n'appartient pas au conseiller."},
    {q:"Quel est l'objectif hebdomadaire de rendez-vous prospects ?", o:["20 rendez-vous par semaine","10 rendez-vous par semaine","5 rendez-vous par semaine","40 rendez-vous par semaine"], e:"20 rendez-vous prospects par semaine."},
    {q:"Combien de devis faut-il réaliser au minimum par entretien ?", o:["2","1","3","5"], e:"Au minimum 2 devis par entretien."},
    {q:"Où est basée la cellule de prospection 3C ?", o:["À Dijon","À Strasbourg","À Paris","À Besançon"], e:"La cellule 3C est basée à Dijon."},
    {q:"Pourquoi le multi-équipement est-il recherché ?", o:["Il augmente la fidélité du client : moins de résiliations, meilleure rentabilité","Il réduit le travail du conseiller","Il est obligatoire pour tous les clients","Il baisse automatiquement les tarifs"], e:"Multi-équipement = fidélisation."},
    {q:"Sur quoi la prime Solde est-elle basée ?", o:["Sur le gain net de sociétaires","Sur le nombre d'appels passés","Sur le chiffre d'affaires de l'agence","Sur l'ancienneté du conseiller"], e:"Prime mensuelle liée aux objectifs ; prime Solde basée sur le gain net de sociétaires."},
    {q:"Quel outil sert de référence sur les produits, et lequel sur la méthode commerciale ?", o:["COMET pour les produits, REFCO pour la méthode commerciale","REFCO pour les produits, COMET pour la méthode commerciale","NEO pour les produits, SMART pour la méthode","Kairos pour les deux"], e:"COMET pour les produits, REFCO pour la méthode commerciale."},
    {q:"Que signifie PRC 2025 ?", o:["Programme Relation Client 2025","Plan de Réduction des Coûts 2025","Prime de Résultat Commercial 2025","Projet de Restructuration des Caisses 2025"], e:"Objectif : devenir le champion de la relation client."}
  ]
};

CONTENU.e2 = {
  essentiel: [
    "NEO est le CRM principal ; SMART sert aux devis et à la souscription.",
    "Agendas : Outlook vers NEO est instantané, Kairos vers NEO prend environ 24 h.",
    "Une interaction NEO contient un canal, une intention et une action.",
    "Codes CSP : 7xx salarié, 8xx retraité, 9xx sans activité. Les codes 700, 800 et 900 sont trop peu précis.",
    "Potentiel = besoin futur avec date de relance. Opportunité = besoin sur lequel agir tout de suite."
  ],
  sections: [
    {t:"Les outils", h:`
      <table><tr><th>Outil</th><th>Rôle</th></tr>
      <tr><td>NEO (Nouvelle Expérience Omnicanale)</td><td>CRM principal : clients, prospects, interactions, agenda, opportunités, potentiels, foyers</td></tr>
      <tr><td>SMART</td><td>Devis et souscription (Souscription Multi Métier Multi cAnal pRo acTive)</td></tr>
      <tr><td>COMET</td><td>Référence produits</td></tr>
      <tr><td>REFCO</td><td>Référence méthode commerciale</td></tr></table>
      <p>Autres outils : SIGMA, Soni@, iVie, GED, JADE, EDITO, BRIA, Médiabarre, PIA, SATRI, SESAME, Outlook, Teams, Copilot, Kairos, Notilus, Mon Université.</p>`},
    {t:"Agendas et interactions", h:`
      <p>Synchronisation des agendas : <b>Kairos → Outlook → NEO</b>. Outlook vers NEO est <b>instantané</b> ; Kairos vers NEO prend <b>environ 24 h</b>.</p>
      <p>Types d'interactions dans NEO : appel entrant, appel sortant, face à face, mail, espace client. Chaque interaction contient un <b>canal</b>, une <b>intention</b> et une <b>action</b>.</p>`},
    {t:"Bien qualifier une fiche", h:`
      <ul><li><b>CSP</b> : 7xx salarié, 8xx retraité, 9xx sans activité. Vigilance sur 700, 800 et 900, insuffisamment qualifiés.</li>
      <li><b>Créer une personne</b> : rechercher par nom et prénom, puis ajouter la date de naissance avant toute création.</li>
      <li><b>Doublons autorisés</b> : fonction différente (un maire, par exemple), assurance collective, courtier.</li>
      <li><b>Consentement téléphonique</b> : laisser « Non renseigné », sauf accord écrit du client, valable 1 an.</li>
      <li><b>Faits marquants</b> : consulter systématiquement les détails FM et les pastilles rouges du foyer.</li></ul>`},
    {t:"Le foyer", h:`
      <p>Le foyer comprend le <b>chargé de famille</b> (souscripteur principal), le <b>conjoint</b> et les <b>enfants à charge</b>. Trois types : familial, groupement d'intérêt, multi-entités.</p>
      <p>Liens hors foyer : parents, grands-parents, enfants de plus de 25 ans, recommandations.</p>`},
    {t:"Potentiels, opportunités, rendez-vous", h:`
      <table><tr><th>Potentiel</th><th>Opportunité</th></tr>
      <tr><td>Besoin futur, validé par le client, avec une date de relance</td><td>Besoin sur lequel on peut agir immédiatement : rendez-vous, étude, devis</td></tr></table>
      <p>Gestion des rendez-vous : <b>fermer</b> l'événement s'il a eu lieu, l'<b>abandonner</b> s'il n'a pas eu lieu, et <b>recréer une action</b> en cas de report.</p>
      <p class="note">Ratio S/P : sinistres / primes. Plus il est élevé, plus le client coûte cher.</p>`}
  ],
  chiffres: [
    ["CRM principal","NEO"],
    ["Outil de devis et de souscription","SMART"],
    ["Délai de synchronisation Kairos vers NEO","Environ 24 h"],
    ["Délai de synchronisation Outlook vers NEO","Instantané"],
    ["Contenu d'une interaction","Canal, intention, action"],
    ["Codes CSP","7xx salarié, 8xx retraité, 9xx sans activité"],
    ["Codes CSP à éviter","700, 800, 900"],
    ["Durée de validité du consentement téléphonique écrit","1 an"],
    ["Âge des enfants classés hors foyer","Plus de 25 ans"]
  ],
  qcm: [
    {q:"Quel outil est le CRM principal du conseiller ?", o:["NEO","SMART","Kairos","COMET"], e:"NEO (Nouvelle Expérience Omnicanale) gère clients, prospects, interactions, agenda, opportunités, potentiels et foyers."},
    {q:"À quoi sert l'outil SMART ?", o:["À réaliser les devis et les souscriptions","À gérer l'agenda","À consulter la méthode commerciale","À suivre les primes du conseiller"], e:"SMART est l'outil de devis et de souscription."},
    {q:"Combien de temps faut-il pour qu'un rendez-vous saisi dans Kairos apparaisse dans NEO ?", o:["Environ 24 heures","C'est instantané","Environ une semaine","Il n'apparaît jamais"], e:"Kairos vers NEO : environ 24 h. Outlook vers NEO : instantané."},
    {q:"Que contient chaque interaction enregistrée dans NEO ?", o:["Un canal, une intention et une action","Un devis, un contrat et une signature","Un nom, une adresse et un RIB","Une date, un tarif et une remise"], e:"Canal, intention, action."},
    {q:"Quel code CSP désigne un retraité ?", o:["8xx","7xx","9xx","6xx"], e:"7xx salarié, 8xx retraité, 9xx sans activité."},
    {q:"Pourquoi faut-il éviter les codes CSP 700, 800 et 900 ?", o:["Ils sont insuffisamment qualifiés","Ils sont réservés aux courtiers","Ils bloquent la souscription","Ils sont interdits par la loi"], e:"Ces codes génériques ne qualifient pas assez la situation du client."},
    {q:"Que faut-il faire avant de créer une nouvelle personne dans NEO ?", o:["Rechercher par nom et prénom, puis ajouter la date de naissance","Créer directement la fiche","Demander l'accord du directeur","Envoyer un devis"], e:"On évite ainsi les doublons."},
    {q:"Dans lequel de ces cas un doublon de fiche est-il autorisé ?", o:["Une personne qui a une fonction différente, comme un maire","Une erreur de saisie de l'adresse","Un client qui a deux contrats","Un client qui déménage"], e:"Doublons autorisés : fonction différente, assurance collective, courtier."},
    {q:"Qui compose le foyer dans NEO ?", o:["Le chargé de famille, le conjoint et les enfants à charge","Toute la famille, grands-parents compris","Uniquement le souscripteur","Les voisins recommandés"], e:"Parents, grands-parents et enfants de plus de 25 ans sont des liens hors foyer."},
    {q:"Dans NEO, quel lien attribue-t-on à un enfant de plus de 25 ans ?", o:["Un lien hors foyer","Un membre du foyer","Un doublon","Un prospect sans lien"], e:"Les enfants de plus de 25 ans font partie des liens hors foyer."},
    {q:"Quelle est la différence entre un potentiel et une opportunité dans NEO ?", o:["Le potentiel est un besoin futur avec date de relance, l'opportunité un besoin sur lequel agir tout de suite","Le potentiel est un client, l'opportunité un prospect","L'opportunité est un besoin futur, le potentiel un besoin immédiat","Ce sont deux noms de la même chose"], e:"Opportunité : rendez-vous, étude ou devis possibles immédiatement."},
    {q:"Un rendez-vous prévu n'a pas eu lieu. Que faut-il faire dans l'outil ?", o:["Abandonner l'événement","Le fermer","Le laisser ouvert","Le supprimer du foyer"], e:"Fermer s'il a eu lieu, abandonner s'il n'a pas eu lieu, recréer une action en cas de report."},
    {q:"Comment renseigner le consentement téléphonique d'un client ?", o:["Laisser « Non renseigné », sauf accord écrit du client valable 1 an","Toujours cocher « Oui »","Toujours cocher « Non »","Le demander oralement et cocher « Oui »"], e:"Seul un accord écrit, valable 1 an, permet de le renseigner."},
    {q:"Que faut-il consulter systématiquement dans le foyer d'un client ?", o:["Les détails des faits marquants et les pastilles rouges","Les publicités envoyées","Les primes du conseiller","Le classement de l'agence"], e:"Faits marquants : détails FM et pastilles rouges."},
    {q:"Quels sont les trois types de foyer dans NEO ?", o:["Familial, groupement d'intérêt et multi-entités","Individuel, couple et famille","Client, prospect et ancien client","Particulier, professionnel et agricole"], e:"Familial, groupement d'intérêt, multi-entités."}
  ]
};

CONTENU.e3 = {
  essentiel: [
    "Un devis se crée dans NEO : fiche client, univers, création d'une étude.",
    "Avant de lancer l'étude, vérifier les faits marquants, la CSP, les coordonnées, le foyer et les contrats existants.",
    "Trois dates : souscription (signature), effet (début des garanties), échéance (date anniversaire).",
    "Les nouveaux contrats reprennent en général l'échéance du premier contrat du sociétaire ; l'outil propose la plus ancienne.",
    "Dans EDITO, cocher le devis GLOBAL et le document, éditer, puis toujours vider le panier avant de quitter."
  ],
  sections: [
    {t:"Créer un devis dans NEO", h:`
      <p>Le chemin : <b>fiche client → univers → création d'une étude</b>.</p>
      <p>Avant de lancer l'étude, vérifier : les <b>faits marquants</b>, la <b>CSP</b>, les <b>coordonnées</b>, le <b>foyer</b> et les <b>contrats existants</b>.</p>
      <p>Le <b>simulateur santé</b>, accessible depuis la création du devis santé, permet de simuler les remboursements et le reste à charge.</p>`},
    {t:"Les dates du contrat", h:`
      <table><tr><th>Date</th><th>Définition</th></tr>
      <tr><td>Souscription</td><td>Date de signature du contrat</td></tr>
      <tr><td>Effet</td><td>Début réel des garanties</td></tr>
      <tr><td>Échéance</td><td>Date anniversaire du contrat</td></tr></table>
      <p>L'échéance est fixée au <b>1er du mois de la date d'effet</b>, ou à la date d'effet elle-même.</p>
      <p><b>Harmonisation des échéances</b> : les nouveaux contrats reprennent généralement l'échéance du premier contrat du sociétaire. Par défaut, l'outil repropose la date la plus ancienne. Exception possible quand les comptes prélevés sont différents.</p>`},
    {t:"TSA réduite", h:`
      <p>Une taxe réduite est accessible aux personnes liées au monde agricole : salarié agricole, résident sur une exploitation agricole active ou profession connexe.</p>`},
    {t:"SMART et EDITO", h:`
      <table><tr><th>Dans SMART</th><th>Action</th></tr>
      <tr><td>Codes couleur</td><td>Indiquent le statut de chaque devis</td></tr>
      <tr><td>Bouton Stylo</td><td>Renommer un devis</td></tr>
      <tr><td>Bouton Dupliquer</td><td>Créer une copie modifiable, souvent à 0 € au départ, en statut orange</td></tr>
      <tr><td>Bouton Corbeille</td><td>Supprimer les études inutiles</td></tr></table>
      <p><b>EDITO</b> : pour éditer un devis validé, le glisser dans le panier ou utiliser le bouton +. Cocher le <b>devis GLOBAL</b> et le document concerné, puis cliquer sur ÉDITER. Envoi par mail ou impression locale.</p>
      <p>Le devis GLOBAL reprend les contrats et les cotisations, sans détailler les garanties.</p>
      <p class="note">Toujours nettoyer EDITO avant de quitter : supprimer les documents restés dans le panier.</p>`}
  ],
  chiffres: [
    ["Chemin de création d'un devis dans NEO","Fiche client → univers → création d'une étude"],
    ["Date de souscription","Date de signature"],
    ["Date d'effet","Début réel des garanties"],
    ["Date d'échéance","Date anniversaire du contrat"],
    ["Échéance proposée par défaut","La plus ancienne du sociétaire"],
    ["Devis qui reprend contrats et cotisations sans détail","Le devis GLOBAL"],
    ["Copie créée par le bouton Dupliquer","À 0 €, statut orange"]
  ],
  qcm: [
    {q:"Quel est le chemin pour créer un devis dans NEO ?", o:["Fiche client, puis univers, puis création d'une étude","Agenda, puis rendez-vous, puis devis","SMART, puis EDITO, puis NEO","Espace client, puis contrat, puis avenant"], e:"Fiche client → univers → création d'une étude."},
    {q:"Que faut-il vérifier dans NEO avant de lancer une étude ?", o:["Les faits marquants, la CSP, les coordonnées, le foyer et les contrats existants","Uniquement le nom et le prénom","Le classement de l'agence","Les tarifs de la concurrence"], e:"Ces vérifications évitent les erreurs de tarif et de foyer."},
    {q:"Qu'est-ce que la date d'effet d'un contrat ?", o:["La date de début réel des garanties","La date de signature","La date anniversaire","La date du premier prélèvement"], e:"Souscription = signature, effet = début des garanties, échéance = date anniversaire."},
    {q:"Qu'est-ce que la date d'échéance d'un contrat ?", o:["Sa date anniversaire","Sa date de signature","La date de fin définitive","La date du premier sinistre"], e:"L'échéance est la date anniversaire, fixée au 1er du mois de la date d'effet ou à la date d'effet."},
    {q:"Quelle date d'échéance l'outil propose-t-il par défaut pour un nouveau contrat d'un sociétaire déjà client ?", o:["La date d'échéance la plus ancienne du sociétaire","La date du jour","Le 1er janvier","La date choisie par le conseiller"], e:"Les nouveaux contrats reprennent généralement l'échéance du premier contrat : c'est l'harmonisation des échéances."},
    {q:"Dans quel cas peut-on ne pas harmoniser l'échéance d'un nouveau contrat avec les précédents ?", o:["Quand les comptes prélevés sont différents","Quand le client le demande sans raison","Quand le contrat est en santé","Jamais"], e:"Exception possible lorsque les comptes prélevés sont différents."},
    {q:"Qui peut bénéficier de la TSA réduite ?", o:["Une personne liée au monde agricole : salarié agricole, résident sur une exploitation active ou profession connexe","Tout client de plus de 60 ans","Les fonctionnaires","Les clients multi-équipés"], e:"L'éligibilité est liée à un lien avec le monde agricole."},
    {q:"À quoi sert le simulateur santé accessible depuis la création d'un devis santé ?", o:["À simuler les remboursements et le reste à charge","À calculer la commission du conseiller","À résilier le contrat concurrent","À imprimer la carte de tiers payant"], e:"Il montre au client ce qu'il serait remboursé et ce qui resterait à sa charge."},
    {q:"Dans SMART, que fait le bouton Dupliquer ?", o:["Il crée une copie modifiable du devis, souvent à 0 € au départ et en statut orange","Il imprime le devis","Il supprime le devis","Il envoie le devis par mail"], e:"Stylo = renommer, Dupliquer = copie modifiable, Corbeille = supprimer."},
    {q:"Dans SMART, à quoi sert le bouton Stylo ?", o:["À renommer un devis","À signer le contrat","À dupliquer le devis","À supprimer l'étude"], e:"Le bouton Stylo permet de renommer un devis."},
    {q:"Que contient le devis GLOBAL édité dans EDITO ?", o:["Les contrats et les cotisations, sans le détail des garanties","Le détail complet des garanties de chaque contrat","Uniquement le contrat santé","Les conditions générales"], e:"Le devis GLOBAL donne une vue d'ensemble des contrats et cotisations."},
    {q:"Que faut-il toujours faire avant de quitter EDITO ?", o:["Le nettoyer : supprimer les documents restés dans le panier","Imprimer tous les documents","Valider à nouveau le devis","Rien de particulier"], e:"Toujours nettoyer EDITO et vider le panier avant de quitter."}
  ]
};

CONTENU.e4 = {
  essentiel: [
    "REFCO est le référentiel commercial : processus, méthodes, argumentaires, règles métier, procédures et informations produits.",
    "La démarche qualité repose sur la norme ISO 9001 : objectifs, satisfaction client et amélioration continue.",
    "PDCA : Plan (dire ce qu'on va faire), Do (faire ce qu'on a dit), Check (vérifier), Act (faire mieux).",
    "INR (Indice Net de Recommandation) = % de promoteurs − % de détracteurs.",
    "Contrôles : client mystère (septembre-octobre), audit interne, audit externe annuel Bureau Veritas."
  ],
  sections: [
    {t:"REFCO", h:`
      <p>REFCO est le <b>référentiel commercial</b>, un outil d'aide à l'activité commerciale. Il contient les processus commerciaux, les méthodes, les argumentaires, les règles métier, les procédures et les informations produits.</p>
      <p class="note">C'est le guide métier du quotidien, pour agir avec efficacité et autonomie.</p>`},
    {t:"La démarche qualité et le PDCA", h:`
      <p>Objectifs : la réalisation des objectifs, la satisfaction client et l'amélioration continue. La démarche s'appuie sur la norme <b>ISO 9001</b>.</p>
      <table><tr><th>Lettre</th><th>Étape</th></tr>
      <tr><td>P (Plan)</td><td>Dire ce qu'on va faire</td></tr>
      <tr><td>D (Do)</td><td>Faire ce qu'on a dit</td></tr>
      <tr><td>C (Check)</td><td>Vérifier ce qu'on a fait</td></tr>
      <tr><td>A (Act)</td><td>Faire mieux</td></tr></table>
      <p>Exemple : phoning → 20 rendez-vous → 6 études → 2 affaires nouvelles → analyse des résultats → amélioration.</p>`},
    {t:"Mesurer et piloter", h:`
      <ul><li><b>INR</b> (Indice Net de Recommandation) = % de promoteurs − % de détracteurs. Il mesure la satisfaction et la capacité des clients à recommander.</li>
      <li><b>PAC</b> (Plan d'Actions Commerciales) : remis chaque année en fin d'année pour préparer l'année suivante, avec des objectifs quantitatifs et qualitatifs.</li></ul>`},
    {t:"Les contrôles", h:`
      <table><tr><th>Contrôle</th><th>Ce qu'il vérifie</th></tr>
      <tr><td>Client mystère</td><td>Généralement entre septembre et octobre : accueil, découverte, méthode commerciale, qualité de service. Toutes les agences ne sont pas visitées chaque année</td></tr>
      <tr><td>Audit interne</td><td>Si les pratiques sont connues, appliquées et améliorées ; recherche de pistes d'amélioration</td></tr>
      <tr><td>Audit Bureau Veritas</td><td>Audit externe de suivi ISO 9001, chaque année sur un périmètre sélectionné ; toutes les agences ne sont pas auditées</td></tr></table>
      <p class="note">Les fondamentaux sécurisent le conseil et protègent le client, le conseiller et l'entreprise.</p>`}
  ],
  chiffres: [
    ["REFCO","Référentiel commercial"],
    ["Norme de la démarche qualité","ISO 9001"],
    ["PDCA","Plan, Do, Check, Act"],
    ["Formule de l'INR","% promoteurs − % détracteurs"],
    ["PAC","Plan d'Actions Commerciales, remis en fin d'année"],
    ["Période habituelle du client mystère","Septembre-octobre"],
    ["Audit externe ISO 9001","Bureau Veritas, chaque année"]
  ],
  qcm: [
    {q:"Qu'est-ce que REFCO ?", o:["Le référentiel commercial : processus, méthodes, argumentaires, règles et informations produits","Le logiciel de devis","Le CRM des clients","Le service de réclamation"], e:"REFCO est le guide métier du quotidien."},
    {q:"Sur quelle norme repose la démarche qualité ?", o:["ISO 9001","ISO 14001","ISO 27001","NF EN 1090"], e:"La démarche qualité est basée sur la norme ISO 9001."},
    {q:"Quels sont les trois objectifs de la démarche qualité ?", o:["La réalisation des objectifs, la satisfaction client et l'amélioration continue","La baisse des tarifs, le recrutement et la publicité","Le contrôle des conseillers, les sanctions et les primes","La réduction des effectifs, l'automatisation et la sous-traitance"], e:"Objectifs, satisfaction client, amélioration continue."},
    {q:"Que signifie la lettre C de la méthode PDCA ?", o:["Check : vérifier ce qu'on a fait","Contrôler les conseillers","Conclure la vente","Client"], e:"Plan, Do, Check, Act : dire, faire, vérifier, améliorer."},
    {q:"Dans la méthode PDCA, que veut dire « Plan » ?", o:["Dire ce qu'on va faire","Faire ce qu'on a dit","Vérifier ce qu'on a fait","Faire mieux"], e:"P = dire ce qu'on va faire."},
    {q:"Dans la méthode PDCA, que veut dire « Act » ?", o:["Faire mieux","Dire ce qu'on va faire","Faire ce qu'on a dit","Vérifier"], e:"A = faire mieux, à partir de l'analyse des résultats."},
    {q:"Comment se calcule l'INR (Indice Net de Recommandation) ?", o:["Pourcentage de promoteurs moins pourcentage de détracteurs","Nombre de clients divisé par nombre de réclamations","Pourcentage de clients satisfaits","Note moyenne des clients sur 10"], e:"INR = % de promoteurs − % de détracteurs."},
    {q:"Que mesure l'INR ?", o:["La satisfaction des clients et leur capacité à recommander l'entreprise","Le chiffre d'affaires de l'agence","Le nombre de sinistres","Le taux de résiliation"], e:"Indice Net de Recommandation."},
    {q:"Qu'est-ce que le PAC ?", o:["Le Plan d'Actions Commerciales, remis en fin d'année pour préparer l'année suivante","Le Programme d'Accueil Client","La Prime Annuelle du Conseiller","Le Plan d'Audit Commercial"], e:"Il fixe des objectifs quantitatifs et qualitatifs."},
    {q:"À quelle période intervient généralement le client mystère ?", o:["Entre septembre et octobre","En janvier","Au printemps","Pendant l'été"], e:"Il vérifie l'accueil, la découverte, la méthode commerciale et la qualité de service."},
    {q:"Toutes les agences reçoivent-elles la visite d'un client mystère chaque année ?", o:["Non","Oui, toutes","Oui, deux fois par an","Seulement les nouvelles agences"], e:"Toutes les agences ne sont pas visitées chaque année."},
    {q:"Quel organisme réalise l'audit externe de suivi ISO 9001 ?", o:["Bureau Veritas","L'ACPR","La CNIL","France Assureurs"], e:"Audit externe annuel, sur un périmètre sélectionné."},
    {q:"Quelle est la différence entre l'audit interne et l'audit Bureau Veritas ?", o:["L'audit interne vérifie les pratiques en interne ; Bureau Veritas réalise l'audit externe de suivi ISO 9001","Il n'y a aucune différence","L'audit interne est réalisé par un client mystère","Bureau Veritas contrôle uniquement les sinistres"], e:"L'un est mené par l'entreprise, l'autre par un organisme extérieur."},
    {q:"Dans l'exemple PDCA du cours, combien d'affaires nouvelles donnent 20 rendez-vous et 6 études ?", o:["2","6","10","20"], e:"Phoning → 20 RDV → 6 études → 2 affaires nouvelles → analyse → amélioration."}
  ]
};
