/* Partie D – Méthode de vente.
   Convention : dans chaque question, la PREMIÈRE proposition est la bonne ; l'appli mélange à l'affichage.
   Chaque énoncé doit se comprendre seul (les questions sont tirées au hasard) : jamais « Et… », « Même… » ni phrase à compléter. */
window.CONTENU = window.CONTENU || {};

CONTENU.d1 = {
  essentiel: [
    "La découverte du R1 se fait avec le GuideDeck. Règle d'or : raisonner pour tout le foyer, assuré, conjoint et enfants.",
    "On commence par la mutuelle obligatoire, l'assureur actuel, le régime (général, local, MSA) et les attentes du client.",
    "Puis on parcourt les postes : soins courants, médecine douce, optique, auditif, dentaire, hospitalisation, assistance.",
    "Avantage multi-contrats : Argent = 5 % dès 2 branches différentes, Or = 10 % dès la 4e branche.",
    "La remise n'est pas rétroactive : elle s'applique aux contrats signés après avoir atteint le palier."
  ],
  sections: [
    {t:"La règle d'or", h:`
      <p class="note">Toujours raisonner pour l'ensemble du foyer : l'assuré, le conjoint et les enfants.</p>
      <p>Premier réflexe : vérifier l'existence d'une <b>mutuelle obligatoire</b> (mutuelle d'entreprise) pour l'un des membres du foyer.</p>`},
    {t:"A. L'introduction", h:`
      <ul><li>Avez-vous une mutuelle obligatoire ?</li>
      <li>Si non : chez qui êtes-vous assuré ? Qui est couvert dans le foyer ? Depuis quand ?</li>
      <li>Connaissez-vous votre régime : général, local ou MSA ?</li>
      <li>Quels sont vos besoins en santé ? Qu'attendez-vous de votre mutuelle ?</li>
      <li>Qu'est-ce qui est important pour vous ? Qu'est-ce qu'une bonne mutuelle pour vous ?</li>
      <li>Qu'est-ce qui vous ferait changer d'assureur ?</li></ul>`},
    {t:"B. Soins courants et C. Médecine douce", h:`
      <ul><li>Consultez-vous régulièrement des spécialistes ? Lesquels, et à quelle fréquence ?</li>
      <li>Quel est le coût des consultations ? Avez-vous un reste à charge ? Est-ce gênant ?</li>
      <li>Suivez-vous un traitement avec des médicaments non remboursés ? Allez-vous parfois en cure ?</li>
      <li>Avez-vous recours à la médecine douce ? À quelle fréquence, pour quel coût et quel reste à charge ?</li>
      <li>Suivez-vous des traitements homéopathiques ?</li></ul>`},
    {t:"D. Optique, auditif et dentaire", h:`
      <ul><li>Portez-vous des lunettes ? À quelle fréquence les changez-vous ? Quel reste à charge sur les verres et les montures ?</li>
      <li>Avez-vous un opticien favori ? <b>Vérifier s'il fait partie du réseau Sévéane.</b> Portez-vous des lentilles ?</li>
      <li>Avez-vous un appareil auditif ou un projet d'équipement ? Quel âge a l'équipement actuel ?</li>
      <li>Avez-vous des soins dentaires prévus ? Avez-vous un devis ?</li>
      <li>Vos enfants suivent-ils un traitement d'orthodontie, ou est-ce prévu ?</li></ul>
      <p class="note">Pour un devis important, penser au crédit à la consommation, et aux avantages multi-contrats.</p>`},
    {t:"E. Hospitalisation et confort, F. Assistance", h:`
      <ul><li>Avez-vous déjà été hospitalisé ? Dans le public ou le privé ? Quel reste à charge ?</li>
      <li>Comment s'est passé le retour à domicile ? Comment avez-vous géré les animaux ou l'aide au quotidien ?</li>
      <li>La chambre individuelle est-elle importante pour vous ? Et les prestations de confort (TV, wifi, journaux) ?</li>
      <li>Le lit et le repas d'accompagnant seraient-ils utiles en cas d'hospitalisation d'un enfant ?</li>
      <li>Avez-vous déjà utilisé la téléconsultation ? Avez-vous eu quelque chose à payer ?</li></ul>
      <p>À mettre en avant : Qare, l'assistance et ses services. <b>Point fort</b> : l'assistance est mobilisable même en ambulatoire ou pendant un traitement lourd (chimiothérapie, radiothérapie). <b>Relaimoi</b> : transférer une partie de ses droits d'assistance à un proche, même non assuré.</p>`},
    {t:"Les avantages multi-contrats", h:`
      <table><tr><th>Avantage</th><th>Condition</th><th>Remise</th></tr>
      <tr><td>Argent</td><td>Contrats dans 2 branches différentes</td><td>−5 % sur chaque contrat</td></tr>
      <tr><td>Or</td><td>À partir de la 4e branche ouverte</td><td>−10 % sur chaque contrat</td></tr></table>
      <p class="note">La remise n'est <b>pas rétroactive</b> : chaque contrat garde la remise du palier atteint au moment où il est signé.</p>
      <ul><li>4 branches signées <b>le même jour</b> : −10 % sur les 4 contrats.</li>
      <li>2 branches signées une première fois, puis 2 autres plus tard : −5 % sur les 2 premiers contrats, −10 % sur les 2 suivants.</li></ul>`},
    {t:"Adapter la garantie au besoin", h:`
      <ul><li>En optique, la base du régime obligatoire est très faible : la complémentaire est essentielle.</li>
      <li>Une <b>affection de longue durée</b> peut réduire le besoin de garanties élevées sur les postes déjà pris en charge à 100 %.</li>
      <li>Médecin DPTAM ou non : cela change le remboursement des honoraires, donc le niveau à conseiller.</li></ul>`}
  ],
  chiffres: [
    ["Règle d'or de la découverte santé","Raisonner pour tout le foyer"],
    ["Outil de la découverte en R1","Le GuideDeck"],
    ["Premier point à vérifier","L'existence d'une mutuelle obligatoire"],
    ["Les 3 régimes à identifier","Général, local, MSA"],
    ["Avantage Argent","2 branches différentes = −5 % sur chaque contrat"],
    ["Avantage Or","Dès la 4e branche = −10 % sur chaque contrat"],
    ["Remise multi-contrats rétroactive ?","Non"],
    ["Question dentaire clé pour les enfants","Orthodontie en cours ou prévue"],
    ["Question hospitalisation clé","Importance de la chambre individuelle"]
  ],
  qcm: [
    {q:"Quelle est la règle d'or de la découverte en santé ?", o:["Poser les questions pour l'ensemble du foyer : assuré, conjoint et enfants","Ne questionner que le souscripteur","Commencer par annoncer le prix","Ne parler que des soins courants"], e:"Les besoins santé se découvrent pour chaque membre du foyer."},
    {q:"Que faut-il vérifier en premier lors d'une découverte santé ?", o:["Si un membre du foyer bénéficie d'une mutuelle obligatoire","Le montant de son épargne","Le nombre de véhicules du foyer","Son ancienneté chez son employeur actuel"], e:"Une mutuelle d'entreprise change complètement le besoin."},
    {q:"En découverte optique, laquelle de ces questions est prioritaire ?", o:["Quand le client a-t-il changé de lunettes pour la dernière fois, et pour quel coût ?","Quelle est la couleur de ses montures ?","Porte-t-il des lunettes de soleil ?","A-t-il déjà cassé ses lunettes ?"], e:"Date et coût du dernier équipement : ils révèlent le besoin réel."},
    {q:"Pourquoi demander au client qui est son opticien habituel ?", o:["Pour savoir s'il fait partie du réseau Sévéane, où la prise en charge est meilleure","Pour lui proposer de changer d'opticien de force","Pour vérifier ses ordonnances","Ce n'est pas utile"], e:"Chez un opticien Sévéane, les verres de la sélection sont pris en charge intégralement dès le niveau 2."},
    {q:"En découverte dentaire, quelle question faut-il poser pour les enfants ?", o:["Un traitement d'orthodontie est-il en cours ou prévu ?","Ont-ils des caries ?","Se brossent-ils les dents ?","Ont-ils déjà eu un implant ?"], e:"L'orthodontie est un poste coûteux, couvert différemment selon le niveau."},
    {q:"En découverte hospitalisation, laquelle de ces questions aide à choisir le niveau ?", o:["La chambre particulière est-elle importante pour vous ?","Connaissez-vous le nom du chef de service ?","Préférez-vous un hôpital proche ?","Avez-vous déjà rendu visite à un proche hospitalisé ?"], e:"La chambre particulière n'est couverte qu'à partir du niveau 2, et mieux aux niveaux supérieurs."},
    {q:"En découverte médecine douce, que faut-il quantifier ?", o:["Le nombre de séances annuelles","Le nombre d'années de pratique du praticien","La durée de chaque séance","La distance jusqu'au cabinet"], e:"Le forfait est de 2 ou 3 séances par an selon le niveau : il faut connaître le volume réel."},
    {q:"En soins courants, quelles informations faut-il recueillir sur les spécialistes consultés ?", o:["La fréquence, les coûts et les dépassements d'honoraires","Uniquement leur adresse","Leur âge et leur ancienneté","Leurs horaires d'ouverture"], e:"Fréquence, coûts et dépassements orientent vers le bon niveau d'honoraires."},
    {q:"Un client est en affection de longue durée. Quelle conséquence cela peut-il avoir sur le conseil ?", o:["Le besoin de garanties élevées peut être réduit sur les postes déjà pris en charge à 100 %","Il doit forcément prendre le niveau 4","Il ne peut pas souscrire de complémentaire","Cela ne change rien"], e:"Les soins liés à l'ALD sont remboursés à 100 % de la base par le régime obligatoire."},
    {q:"Quel outil sert de trame à la découverte santé pendant le premier rendez-vous ?", o:["Le GuideDeck","EDITO","SMART","REFCO"], e:"La découverte se fait avec le GuideDeck, partie santé."},
    {q:"Quelles sont les trois sortes de régime à identifier pendant la découverte ?", o:["Général, local et MSA","Public, privé et mixte","Salarié, cadre et dirigeant","Niveau 1, niveau 2 et niveau 3"], e:"Connaître le régime du client change les remboursements de base."},
    {q:"Laquelle de ces questions fait partie de l'introduction de la découverte santé ?", o:["Qu'est-ce qui vous ferait changer d'assureur ?","Combien coûte votre voiture ?","Quel est votre salaire ?","Avez-vous déjà eu un sinistre habitation ?"], e:"L'introduction explore les attentes : ce qu'est une bonne mutuelle, ce qui ferait changer d'assureur."},
    {q:"Pourquoi demander comment s'est passé le retour à domicile après une hospitalisation ?", o:["Pour faire ressortir le besoin d'assistance : aide au quotidien, garde des animaux","Pour vérifier les dates d'hospitalisation","Pour calculer le forfait journalier","Ce n'est pas une question de la découverte"], e:"Ces questions préparent la présentation de l'assistance."},
    {q:"Quel point fort de l'assistance faut-il mettre en avant pendant la découverte ?", o:["Elle est mobilisable même en ambulatoire ou pendant un traitement lourd comme une chimiothérapie","Elle n'est disponible qu'au niveau 4","Elle remplace la complémentaire santé","Elle ne fonctionne qu'à l'étranger"], e:"Assistance mobilisable même en ambulatoire, chimiothérapie ou radiothérapie."},
    {q:"Que propose-t-on à un client qui a un devis dentaire important ?", o:["De penser au crédit à la consommation et aux avantages multi-contrats","De reporter ses soins","De changer de dentiste","De souscrire le niveau 4 pour un mois seulement"], e:"Le GuideDeck rappelle ces deux leviers pour les gros devis."},
    {q:"Quelle remise apporte l'avantage multi-contrats Argent ?", o:["5 % sur chaque contrat, dès 2 branches différentes","10 % sur chaque contrat, dès 2 branches","5 % sur le contrat le plus cher","5 % dès 2 contrats auto"], e:"Avantage Argent : 2 branches différentes = −5 %."},
    {q:"À partir de combien de branches ouvertes le client bénéficie-t-il de l'avantage Or à 10 % ?", o:["4 branches","2 branches","3 branches","5 branches"], e:"Avantage Or : −10 % dès la 4e branche ouverte."},
    {q:"Un client signe le même jour quatre contrats dans quatre branches différentes. Quelle remise s'applique ?", o:["10 % sur chacun des quatre contrats","5 % sur les deux premiers et 10 % sur les deux autres","5 % sur chacun","10 % seulement sur le quatrième"], e:"Le palier de 4 branches est atteint à la signature : −10 % sur les 4."},
    {q:"Un client signe deux branches, puis deux autres branches quelques mois plus tard. Quelles remises s'appliquent ?", o:["5 % sur les deux premiers contrats et 10 % sur les deux suivants","10 % sur les quatre contrats","5 % sur les quatre contrats","Aucune remise sur les deux premiers"], e:"La remise n'est pas rétroactive : les deux premiers contrats gardent −5 %."},
    {q:"La remise multi-contrats est-elle rétroactive ?", o:["Non, chaque contrat garde la remise du palier atteint au moment de sa signature","Oui, tous les contrats passent au nouveau palier","Oui, mais seulement à l'échéance suivante","Seulement pour le contrat santé"], e:"Pas de rétroactivité : signer toutes les branches en même temps donne la meilleure remise."},
    {q:"Pourquoi la complémentaire est-elle essentielle en optique ?", o:["Parce que la base de remboursement du régime obligatoire est très faible","Parce que l'optique n'existe pas en 100 % Santé","Parce que les lunettes sont interdites sans mutuelle","Parce que le régime obligatoire rembourse 100 %"], e:"Base de 0,15 € à 60 % : le régime obligatoire ne rembourse presque rien."}
  ]
};

CONTENU.d2 = {
  essentiel: [
    "Le R1 suit cinq temps : présentation, cadrage, découverte, mise en situation, reformulation.",
    "Une bonne découverte utilise six outils : questions ouvertes, questions fermées, silences, écoute active, reformulation, contre-questions.",
    "Faire exprimer les frustrations du prospect (pain points), puis les reformuler.",
    "Découvrir les besoins spontanés et créés, les motivations d'achat, le budget et les informations techniques.",
    "Un R1 dure environ 45 minutes et se termine par « Qu'avez-vous pensé de notre entretien ? »."
  ],
  sections: [
    {t:"Le déroulé du premier rendez-vous (R1)", h:`
      <ol><li>Présentation, avec le visuel commercial particulier.</li>
      <li>Cadrage de l'entretien et des étapes à venir.</li>
      <li>Découverte, avec le GuideDeck.</li>
      <li>Questionnement, écoute active, observation et mise en situation.</li>
      <li>Reformulation de fin de R1.</li></ol>
      <p>Durée moyenne : <b>environ 45 minutes</b>.</p>`},
    {t:"Les six outils de la découverte", h:`
      <table><tr><th>Outil</th><th>À quoi il sert</th></tr>
      <tr><td>Questions ouvertes</td><td>Faire parler le client</td></tr>
      <tr><td>Questions fermées</td><td>Valider un point précis</td></tr>
      <tr><td>Silences</td><td>Laisser le client compléter sa pensée</td></tr>
      <tr><td>Écoute active</td><td>Montrer qu'on a compris et relancer</td></tr>
      <tr><td>Reformulation</td><td>Vérifier et faire valider ce qui a été dit</td></tr>
      <tr><td>Contre-questions</td><td>Répondre à une question par une question pour creuser</td></tr></table>`},
    {t:"Les questions qui font parler", h:`
      <ul><li>Qu'attendez-vous de nous ? Qu'attendez-vous d'un assureur ?</li>
      <li>Qu'est-ce qui vous ferait changer d'assureur ?</li>
      <li>Qu'est-ce qu'un bon assureur pour vous ? Un bon contrat ?</li></ul>
      <p><b>Pain points</b> : faire exprimer les frustrations du prospect, puis reformuler. Exemple : « Si j'ai bien compris, la réactivité est un point clé pour vous ? »</p>`},
    {t:"La technique du schéma", h:`
      <p>Dessiner une voiture, une maison et une famille. Faire classer les priorités, puis les budgets réellement consacrés à chaque sujet. Le but : faire émerger les incohérences (par exemple, la famille classée en premier mais le plus petit budget).</p>`},
    {t:"Ce qu'il faut ressortir du R1", h:`
      <ul><li>Les besoins spontanés et les besoins créés.</li>
      <li>Les motivations d'achat.</li>
      <li>Le budget disponible.</li>
      <li>Les informations techniques.</li></ul>
      <p>Question de fin : <b>« Qu'avez-vous pensé de notre entretien ? »</b> La réponse sert à rebondir sur les recommandations.</p>
      <p class="note">Bonne pratique : récupérer un maximum de documents dès le R1, avec le téléphone professionnel, pour préparer le R2.</p>`}
  ],
  chiffres: [
    ["Durée moyenne d'un R1","Environ 45 minutes"],
    ["Nombre d'outils de la découverte","6"],
    ["Les 3 dessins de la technique du schéma","Voiture, maison, famille"],
    ["Question de fin de R1","« Qu'avez-vous pensé de notre entretien ? »"],
    ["Outil de découverte utilisé en R1","Le GuideDeck"]
  ],
  qcm: [
    {q:"Quelle est la durée moyenne d'un premier rendez-vous (R1) ?", o:["Environ 45 minutes","Environ 15 minutes","Environ 2 heures","Environ 1 h 30"], e:"Un R1 dure en moyenne 45 minutes."},
    {q:"Lequel de ces éléments ne fait PAS partie des six outils d'une bonne découverte ?", o:["L'argumentation produit","Les silences","Les contre-questions","La reformulation"], e:"Les six outils : questions ouvertes, questions fermées, silences, écoute active, reformulation, contre-questions."},
    {q:"Quelle est l'étape qui clôt le premier rendez-vous (R1) ?", o:["La reformulation de fin de R1","La signature du contrat","La présentation du tarif","Le cadrage de l'entretien"], e:"Le R1 se termine par une reformulation ; la proposition vient au R2."},
    {q:"Avec quel outil le conseiller mène-t-il la découverte en R1 ?", o:["Le GuideDeck","Le tableau des garanties","Le simulateur de tarif","Le relevé d'information"], e:"La découverte se fait avec le GuideDeck."},
    {q:"Que sont les « pain points » en découverte ?", o:["Les frustrations du prospect, à faire exprimer puis reformuler","Les points faibles du conseiller","Les garanties les plus chères","Les questions fermées"], e:"Exemple de reformulation : « Si j'ai bien compris, la réactivité est un point clé pour vous ? »"},
    {q:"En quoi consiste la technique du schéma ?", o:["Dessiner voiture, maison et famille, faire classer les priorités puis les budgets pour révéler les incohérences","Dessiner le parcours de soins du client","Faire un graphique des tarifs concurrents","Dessiner l'organigramme de l'agence"], e:"Les écarts entre priorités et budgets font émerger les besoins."},
    {q:"Lequel de ces éléments faut-il découvrir lors d'un R1 ?", o:["Les motivations d'achat du client","Le nom du conseiller du concurrent","Les résultats financiers de l'assureur","Le salaire du conjoint au centime près"], e:"Besoins spontanés et créés, motivations d'achat, budget, informations techniques."},
    {q:"Quelle est la différence entre un besoin spontané et un besoin créé ?", o:["Le besoin spontané est exprimé par le client, le besoin créé est révélé par le questionnement","Le besoin spontané est urgent, le besoin créé est inutile","Le besoin créé est inventé par le conseiller pour vendre plus","Il n'y a aucune différence"], e:"Le questionnement fait émerger des besoins que le client n'avait pas formulés."},
    {q:"Quelle question pose-t-on à la fin d'un R1 ?", o:["Qu'avez-vous pensé de notre entretien ?","Quand voulez-vous signer ?","Combien payez-vous chez votre assureur ?","Avez-vous d'autres questions ?"], e:"La réponse sert à rebondir sur la demande de recommandations."},
    {q:"Pourquoi récupérer un maximum de documents du client dès le R1 ?", o:["Pour préparer une proposition précise au R2","Pour les archiver sans les lire","Pour éviter un R2","C'est interdit"], e:"Avec le téléphone professionnel, on récupère les documents utiles à l'étude du R2."},
    {q:"Laquelle de ces questions sert à faire exprimer les attentes du prospect en découverte ?", o:["Qu'est-ce qui vous ferait changer d'assureur ?","Voulez-vous signer aujourd'hui ?","Préférez-vous le niveau 2 ou 3 ?","Avez-vous un RIB sur vous ?"], e:"Questions clés : qu'attendez-vous d'un assureur, qu'est-ce qui vous ferait changer, qu'est-ce qu'un bon contrat…"}
  ]
};

CONTENU.d3 = {
  essentiel: [
    "Le R2 suit quatre temps : reformulation, proposition, conclusion, recommandations.",
    "Argumenter avec des images parlantes, en reprenant les besoins exprimés au R1 et en faisant valider régulièrement.",
    "Travailler le point sensible de chaque univers et chercher l'affectif.",
    "Conclure avec des questions engageantes : « On y va ? », date de prélèvement, date d'effet.",
    "Les objections arrivent à toutes les étapes : on les traite par le questionnement et la découverte."
  ],
  sections: [
    {t:"Le déroulé du second rendez-vous (R2)", h:`
      <ol><li><b>Reformulation</b> des besoins découverts au R1.</li>
      <li><b>Proposition</b>.</li>
      <li><b>Conclusion</b>.</li>
      <li><b>Recommandations</b>.</li></ol>`},
    {t:"L'argumentation", h:`
      <ul><li>Utiliser des <b>images parlantes</b>.</li>
      <li>Reprendre les <b>besoins exprimés au R1</b>.</li>
      <li><b>Faire valider</b> régulièrement.</li>
      <li>Travailler le <b>point sensible</b> de chaque univers.</li>
      <li>Chercher l'<b>affectif</b>.</li></ul>`},
    {t:"Conclure", h:`
      <p>On conclut avec des <b>questions engageantes</b>, qui supposent l'accord :</p>
      <ul><li>« On y va ? »</li>
      <li>« Quelle date de prélèvement souhaitez-vous ? »</li>
      <li>« Quelle date de prise d'effet souhaitez-vous ? »</li></ul>`},
    {t:"Les objections", h:`
      <p>Elles sont présentes <b>à toutes les étapes</b>, pas seulement à la conclusion. On les traite par le <b>questionnement et la découverte</b> : comprendre ce qu'il y a derrière avant de répondre.</p>`}
  ],
  chiffres: [
    ["Les 4 étapes du R2","Reformulation, proposition, conclusion, recommandations"],
    ["Exemples de questions engageantes","« On y va ? », date de prélèvement, date d'effet"],
    ["Traitement des objections","Par le questionnement et la découverte"]
  ],
  qcm: [
    {q:"Dans quel ordre se déroule un second rendez-vous (R2) ?", o:["Reformulation, proposition, conclusion, recommandations","Proposition, découverte, conclusion","Présentation, cadrage, découverte, reformulation","Conclusion, proposition, reformulation"], e:"Le R2 repart de la reformulation du R1, puis propose, conclut et demande des recommandations."},
    {q:"Par quoi commence le second rendez-vous (R2) ?", o:["Par la reformulation des besoins du R1","Par la présentation du tarif","Par la signature","Par la demande de recommandations"], e:"On reformule pour faire valider les besoins avant de proposer."},
    {q:"Laquelle de ces pratiques fait partie d'une bonne argumentation ?", o:["Reprendre les besoins exprimés au R1","Réciter toutes les garanties du contrat","Parler uniquement du prix","Éviter de faire valider le client"], e:"Images parlantes, besoins du R1, validation régulière, point sensible, affectif."},
    {q:"Qu'est-ce qu'une question engageante pour conclure une vente ?", o:["Une question qui suppose l'accord, comme « Quelle date de prélèvement souhaitez-vous ? »","Une question ouverte sur les attentes du client","Une question sur ses précédents assureurs","Une question piège"], e:"Exemples : « On y va ? », date de prélèvement, date de prise d'effet."},
    {q:"Laquelle de ces phrases est une question engageante de conclusion ?", o:["Quelle date de prise d'effet souhaitez-vous ?","Qu'attendez-vous d'un assureur ?","Qu'avez-vous pensé de notre entretien ?","Qu'est-ce qui vous ferait changer d'assureur ?"], e:"Elle fait avancer vers la signature en supposant l'accord."},
    {q:"À quel moment de la vente les objections apparaissent-elles ?", o:["À toutes les étapes","Uniquement à la conclusion","Uniquement au téléphone","Jamais si la découverte est bonne"], e:"Les objections sont présentes à toutes les étapes."},
    {q:"Comment traiter une objection du client ?", o:["Par le questionnement et la découverte","En la contredisant immédiatement","En baissant le prix","En l'ignorant"], e:"On comprend d'abord ce qu'il y a derrière l'objection, en posant des questions."},
    {q:"Pourquoi chercher l'affectif dans l'argumentation ?", o:["Parce que la décision d'achat repose aussi sur l'émotion, la famille, la sécurité","Pour éviter de parler des garanties","Pour raccourcir le rendez-vous","Ce n'est pas recommandé"], e:"Chercher l'affectif et le point sensible de chaque univers rend l'argument parlant."},
    {q:"Quelle est la dernière étape du second rendez-vous (R2) ?", o:["Les recommandations","La reformulation","La découverte","La présentation"], e:"Après la conclusion, on demande des recommandations."}
  ]
};

CONTENU.d4 = {
  essentiel: [
    "L'objectif du phoning est d'obtenir un rendez-vous, pas de vendre au téléphone.",
    "« Comparer n'est pas changer » : une phrase pour lever le frein du prospect.",
    "Répondre aux objections par des questions.",
    "Proposer des alternatives fermées : mardi ou jeudi, matin ou après-midi.",
    "Recommandations en 5 temps : demander des noms, faire parler de vous, recontacter le client, appeler la recommandation, suivre le parrainage."
  ],
  sections: [
    {t:"Le phoning", h:`
      <ul><li><b>Objectif</b> : obtenir un rendez-vous.</li>
      <li>« <b>Comparer n'est pas changer</b> » : le prospect peut accepter un rendez-vous sans s'engager à quitter son assureur.</li>
      <li>Répondre aux objections <b>par des questions</b>.</li>
      <li>Proposer des <b>alternatives fermées</b> pour fixer le rendez-vous : « mardi ou jeudi ? », « plutôt le matin ou l'après-midi ? ».</li></ul>`},
    {t:"Les recommandations", h:`
      <p>On les prépare dès la fin du R1 (« Qu'avez-vous pensé de notre entretien ? ») et on les demande au R2.</p>
      <ol><li>Demander des noms.</li>
      <li>Faire parler le client de vous à ses proches.</li>
      <li>Recontacter le client.</li>
      <li>Appeler la recommandation.</li>
      <li>Suivre le parrainage.</li></ol>`}
  ],
  chiffres: [
    ["Objectif du phoning","Obtenir un rendez-vous"],
    ["Phrase clé du phoning","« Comparer n'est pas changer »"],
    ["Technique pour fixer le rendez-vous","Les alternatives fermées"],
    ["Nombre d'étapes de la recommandation","5"]
  ],
  qcm: [
    {q:"Quel est l'objectif d'un appel de phoning ?", o:["Obtenir un rendez-vous","Vendre un contrat au téléphone","Faire un devis complet","Résilier le contrat du concurrent"], e:"Le phoning sert à décrocher un rendez-vous."},
    {q:"Quelle phrase aide à lever le frein d'un prospect au téléphone ?", o:["Comparer n'est pas changer","C'est notre dernière offre","Tout le monde a déjà signé","Vous ne trouverez pas moins cher"], e:"Accepter un rendez-vous n'engage pas à changer d'assureur."},
    {q:"Comment répondre à une objection au téléphone ?", o:["Par une question","Par un argument tarifaire","En raccrochant","En insistant sans écouter"], e:"On répond aux objections par des questions."},
    {q:"Qu'est-ce qu'une alternative fermée pour fixer un rendez-vous ?", o:["Proposer deux choix, comme « mardi ou jeudi ? »","Demander « Quand êtes-vous libre ? »","Imposer une date","Laisser le prospect rappeler"], e:"Mardi ou jeudi, matin ou après-midi : le prospect choisit un créneau, pas s'il accepte."},
    {q:"Laquelle de ces formulations est une alternative fermée ?", o:["Préférez-vous le matin ou l'après-midi ?","Quand voulez-vous qu'on se voie ?","Seriez-vous d'accord pour un rendez-vous ?","Avez-vous un moment un jour ?"], e:"Deux options proposées, sans question oui/non."},
    {q:"Quelle est la première étape de la démarche de recommandation ?", o:["Demander des noms","Appeler la recommandation","Suivre le parrainage","Envoyer un devis"], e:"Demander des noms, faire parler de vous, recontacter le client, appeler la recommandation, suivre le parrainage."},
    {q:"Quelle est la dernière étape de la démarche de recommandation ?", o:["Suivre le parrainage","Demander des noms","Recontacter le client","Faire parler le client de vous"], e:"On termine par le suivi du parrainage."},
    {q:"Combien d'étapes compte la démarche de recommandation ?", o:["5","3","4","7"], e:"Demander des noms, faire parler de vous, recontacter le client, appeler la recommandation, suivre le parrainage."},
    {q:"Comment prépare-t-on la demande de recommandations dès le premier rendez-vous ?", o:["En demandant « Qu'avez-vous pensé de notre entretien ? » et en rebondissant sur la réponse","En demandant la liste de ses contacts téléphoniques","En offrant une remise contre des noms","On ne la prépare pas au R1"], e:"La question de fin de R1 ouvre la porte aux recommandations."}
  ]
};
