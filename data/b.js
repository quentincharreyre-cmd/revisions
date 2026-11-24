/* Partie B – Système de santé et remboursement.
   Convention : dans chaque question, la PREMIÈRE proposition est la bonne ; l'appli mélange à l'affichage.
   Chaque énoncé doit se comprendre seul (les questions sont tirées au hasard) : jamais « Et… », « Même… » ni phrase à compléter.
   calc:true = question de calcul ; v:true = point à vérifier avec le formateur. */
window.CONTENU = window.CONTENU || {};

CONTENU.b1 = {
  essentiel: [
    "Tout le monde relève d'un régime obligatoire : général, agricole, indépendants ou régimes spéciaux.",
    "Le régime obligatoire rembourse un pourcentage d'un tarif de référence, jamais la dépense réelle.",
    "La complémentaire couvre tout ou partie de ce qui reste, sans jamais dépasser la dépense réelle.",
    "En régime local (Alsace-Moselle), le régime obligatoire rembourse davantage : la complémentaire a moins à compléter.",
    "La télétransmission fait circuler automatiquement les décomptes entre régime obligatoire et complémentaire."
  ],
  sections: [
    {t:"Les régimes obligatoires", h:`
      <p>Le régime obligatoire (RO), aussi appelé régime de base, est la première couche de remboursement. Il en existe quatre familles :</p>
      <ul><li><b>Régime général</b> : la majorité des salariés.</li>
      <li><b>Régime agricole</b> : géré par la MSA.</li>
      <li><b>Régime des indépendants</b>.</li>
      <li><b>Régimes spéciaux</b>.</li></ul>
      <p>La <b>PUMA</b> (Protection Universelle Maladie) garantit la prise en charge des frais de santé à toute personne qui travaille ou réside en France.</p>`},
    {t:"Le régime local d'Alsace-Moselle", h:`
      <p>Les assurés du régime local bénéficient de taux plus élevés du régime obligatoire :</p>
      <table><tr><th>Poste</th><th>Régime général</th><th>Régime local</th></tr>
      <tr><td>Consultation</td><td>70 %</td><td>90 %</td></tr>
      <tr><td>Optique</td><td>60 %</td><td>90 %</td></tr>
      <tr><td>Frais de séjour à l'hôpital</td><td>80 %</td><td>100 %</td></tr>
      <tr><td>Forfait journalier hospitalier</td><td>Non remboursé</td><td>Pris en charge</td></tr></table>
      <p>Seule la caisse primaire d'assurance maladie peut attribuer le droit au régime local.</p>
      <p class="note">Conséquence pour une garantie à 100 % de la base de remboursement : la complémentaire verse 30 % en régime général, mais seulement 10 % en régime local.</p>`},
    {t:"Le rôle de la complémentaire", h:`
      <p>La complémentaire santé intervient <b>toujours après</b> le régime obligatoire. Trois règles à retenir :</p>
      <ul><li>Elle rembourse en complément du régime obligatoire.</li>
      <li>Ses garanties s'expriment en pourcentage de la base de remboursement, <b>part du régime obligatoire incluse</b>.</li>
      <li>Le total remboursé ne dépasse jamais les <b>frais réels</b>.</li></ul>`},
    {t:"La télétransmission", h:`
      <p><b>NOEMIE</b> signifie Norme Ouverte d'Échanges Maladie avec les Intervenants Extérieurs. Elle permet l'échange automatique des décomptes entre le régime obligatoire et la complémentaire : l'assuré n'a pas à envoyer ses relevés.</p>`}
  ],
  chiffres: [
    ["Taux du régime obligatoire sur une consultation, régime général","70 %"],
    ["Taux du régime obligatoire sur une consultation, régime local","90 %"],
    ["Frais de séjour à l'hôpital : régime général / régime local","80 % / 100 %"],
    ["Optique : régime général / régime local","60 % / 90 %"],
    ["Garantie à 100 % BR : part de la complémentaire en régime général","30 %"],
    ["Garantie à 100 % BR : part de la complémentaire en régime local","10 %"]
  ],
  qcm: [
    {q:"Que signifie PUMA ?", o:["Protection Universelle Maladie","Prestation Unique Maladie et Accident","Plan Universel des Mutuelles Agréées","Protection Unifiée Maladie et Assistance"], e:"La Protection Universelle Maladie garantit la prise en charge des frais de santé à toute personne qui travaille ou réside en France."},
    {q:"Parmi ces propositions, laquelle n'est PAS un régime obligatoire d'assurance maladie ?", o:["La complémentaire d'entreprise","Le régime général","Le régime agricole","Le régime des indépendants"], e:"Les régimes obligatoires sont le régime général, le régime agricole, celui des indépendants et les régimes spéciaux. La complémentaire vient en plus."},
    {q:"Quel organisme gère le régime agricole ?", o:["La MSA","La CPAM","L'URSSAF","La CAF"], e:"Le régime agricole est géré par la MSA."},
    {q:"En régime général, quel pourcentage de la base de remboursement le régime obligatoire verse-t-il pour une consultation ?", o:["70 %","60 %","80 %","90 %"], e:"70 % en régime général, 90 % en régime local."},
    {q:"En régime local d'Alsace-Moselle, quel pourcentage de la base de remboursement le régime obligatoire verse-t-il pour une consultation ?", o:["90 %","70 %","80 %","100 %"], e:"Le régime local rembourse 90 % de la base pour une consultation, contre 70 % au régime général."},
    {q:"Un assuré du régime général a une garantie à 100 % de la base de remboursement sur les consultations. Quelle part la complémentaire verse-t-elle ?", o:["30 % de la base","100 % de la base","70 % de la base","10 % de la base"], e:"La garantie inclut la part du régime obligatoire : 100 % = 70 % du régime obligatoire + 30 % de la complémentaire."},
    {q:"Un assuré du régime local d'Alsace-Moselle a une garantie à 100 % de la base de remboursement sur les consultations. Quelle part la complémentaire verse-t-elle ?", o:["10 % de la base","30 % de la base","90 % de la base","Rien"], e:"En régime local : 90 % du régime obligatoire + 10 % de la complémentaire."},
    {q:"Quelle part des frais de séjour à l'hôpital le régime obligatoire prend-il en charge ?", o:["80 % en régime général, 100 % en régime local","70 % en régime général, 90 % en régime local","100 % dans les deux régimes","60 % en régime général, 90 % en régime local"], e:"Les frais de séjour sont pris en charge à 80 % en général (100 % dans certains cas), et intégralement pour le régime local."},
    {q:"Pour un assuré du régime local d'Alsace-Moselle, comment le forfait journalier hospitalier est-il pris en charge ?", o:["Il est pris en charge par le régime obligatoire","Il reste toujours à sa charge","Il est remboursé à 80 %","Il est remboursé seulement en clinique privée"], e:"Le forfait journalier n'est pas remboursé par le régime obligatoire, sauf pour les bénéficiaires du régime local."},
    {q:"À quoi sert la télétransmission NOEMIE ?", o:["À échanger automatiquement les décomptes entre régime obligatoire et complémentaire","À vérifier les droits de l'assuré à la pharmacie","À calculer la cotisation de la complémentaire","À déclarer un médecin traitant"], e:"NOEMIE : Norme Ouverte d'Échanges Maladie avec les Intervenants Extérieurs."},
    {q:"Quelle limite s'applique toujours au total des remboursements du régime obligatoire et de la complémentaire ?", o:["La dépense réelle","Deux fois la base de remboursement","Le plafond mensuel de la Sécurité sociale","La base de remboursement"], e:"Les remboursements cumulés ne peuvent jamais dépasser les frais réels."},
    {q:"Dans un tableau de garanties, que signifie une garantie « 150 % BR » ?", o:["150 % de la base, part du régime obligatoire incluse","150 % de la base, en plus du régime obligatoire","150 % de la dépense réelle","150 % du ticket modérateur"], e:"Les garanties exprimées en % de la base incluent le remboursement du régime obligatoire."},
    {q:"Qui attribue le droit au régime local d'Alsace-Moselle ?", o:["La caisse primaire d'assurance maladie","La complémentaire santé","L'employeur","Le médecin traitant"], e:"La CPAM dispose d'une compétence exclusive pour attribuer le droit au régime local."},
    {q:"En optique, à quel taux le régime obligatoire rembourse-t-il un assuré du régime local d'Alsace-Moselle ?", o:["90 %","60 %","70 %","100 %"], e:"60 % en régime général, 90 % en régime local."}
  ]
};

CONTENU.b2 = {
  essentiel: [
    "Depuis 2016, tout employeur du privé doit proposer une complémentaire santé collective et en payer au moins 50 %.",
    "L'adhésion du salarié est obligatoire, sauf cas de dispense.",
    "Fonction publique : obligation côté État, liberté côté territoriale, réforme en cours de déploiement côté hospitalière.",
    "Retraités, étudiants sans activité et demandeurs d'emploi choisissent librement leur complémentaire.",
    "Premier réflexe en découverte : vérifier s'il existe une mutuelle obligatoire dans le foyer."
  ],
  sections: [
    {t:"La mutuelle d'entreprise", h:`
      <p>L'<b>ANI</b> (accord national interprofessionnel) a rendu la complémentaire santé collective <b>obligatoire depuis 2016</b> dans le secteur privé. L'employeur finance <b>au moins 50 %</b> de la cotisation.</p>`},
    {t:"Qui est obligé d'adhérer ?", h:`
      <table><tr><th>Statut</th><th>Proposée par l'employeur</th><th>Adhésion obligatoire</th><th>Refus possible</th></tr>
      <tr><td>Salarié du privé en CDI</td><td>Oui</td><td>Oui</td><td>Oui, cas de dispense légaux</td></tr>
      <tr><td>Salarié du privé en CDD</td><td>Oui</td><td>Oui en principe</td><td>Oui, davantage de dispenses</td></tr>
      <tr><td>Temps partiel du privé</td><td>Oui</td><td>Oui en principe</td><td>Oui, certains cas</td></tr>
      <tr><td>Plusieurs employeurs</td><td>Oui</td><td>Pas nécessairement</td><td>Peut refuser les autres s'il est déjà couvert par l'une</td></tr>
      <tr><td>Retraité, étudiant sans activité, demandeur d'emploi</td><td>Non</td><td>Non</td><td>Choix libre</td></tr></table>`},
    {t:"La fonction publique", h:`
      <p>La <b>PSC</b> (Protection Sociale Complémentaire) regroupe surtout la complémentaire santé et la prévoyance (maintien de salaire en cas d'arrêt, invalidité, décès).</p>
      <table><tr><th>Versant</th><th>Proposée par l'employeur</th><th>Adhésion obligatoire</th><th>Refus possible</th></tr>
      <tr><td>État (fonctionnaire ou contractuel)</td><td>Oui</td><td>Oui</td><td>Oui, dispenses prévues par les textes</td></tr>
      <tr><td>Territoriale (fonctionnaire ou contractuel)</td><td>Oui, participation de l'employeur</td><td>Non</td><td>Libre de souscrire ou non</td></tr>
      <tr><td>Hospitalière (fonctionnaire ou contractuel)</td><td>Selon le déploiement de la réforme</td><td>Pas d'obligation générale à ce jour</td><td>Variable</td></tr></table>`},
    {t:"Reconnaître le versant", h:`
      <ul><li><b>État</b> : Éducation nationale, impôts, préfecture, police nationale, justice, douanes, armées.</li>
      <li><b>Territoriale</b> : mairie, communauté de communes, métropole, conseil départemental, conseil régional.</li>
      <li><b>Hospitalière</b> : personnels des hôpitaux publics (soignants, administratifs, techniques).</li></ul>
      <p class="note">Dans chaque versant, on trouve des fonctionnaires (titulaires) et des agents contractuels.</p>`}
  ],
  chiffres: [
    ["Année où la complémentaire collective devient obligatoire dans le privé","2016"],
    ["Part minimale de la cotisation payée par l'employeur","50 %"],
    ["PSC","Protection Sociale Complémentaire : santé + prévoyance"],
    ["Fonction publique où l'adhésion est obligatoire","État"],
    ["Fonction publique où l'agent reste libre de souscrire","Territoriale"]
  ],
  qcm: [
    {q:"Depuis quelle année la complémentaire santé collective est-elle obligatoire dans les entreprises du privé ?", o:["2016","2005","2014","2020"], e:"L'accord national interprofessionnel l'impose depuis 2016."},
    {q:"Quelle part minimale de la cotisation l'employeur du privé doit-il financer ?", o:["50 %","25 %","75 %","100 %"], e:"Le financement de l'employeur est d'au moins 50 %."},
    {q:"Un salarié du privé en CDI peut-il refuser d'adhérer à la mutuelle de son entreprise ?", o:["Oui, mais seulement dans certains cas de dispense légaux","Oui, librement","Non, jamais","Oui, s'il a plus de 50 ans"], e:"L'adhésion est obligatoire, sauf cas de dispense prévus par la loi."},
    {q:"Pour la mutuelle d'entreprise, quelle est la situation d'un salarié en CDD par rapport à un salarié en CDI ?", o:["Il a davantage de possibilités de dispense","Il n'a aucune possibilité de dispense","Il n'a pas le droit d'adhérer","Les règles sont exactement les mêmes, sans exception"], e:"Adhésion obligatoire en principe, mais avec plus de cas de dispense."},
    {q:"Un salarié du privé a deux employeurs qui proposent chacun une mutuelle. Que peut-il faire ?", o:["Refuser les autres mutuelles s'il est déjà couvert par l'une d'elles","Il doit adhérer aux deux","Il doit n'adhérer à aucune","Il choisit une mutuelle individuelle à la place"], e:"Avec plusieurs employeurs, l'adhésion à chaque mutuelle n'est pas nécessaire s'il est déjà couvert par l'une."},
    {q:"Pour la complémentaire santé, quelle règle s'applique à un fonctionnaire territorial ?", o:["Il est libre de souscrire ou non, avec une participation de son employeur","Il doit obligatoirement adhérer au contrat de son employeur","Il n'a droit à aucune participation de son employeur","Il relève des mêmes règles que le secteur privé"], e:"Dans la fonction publique territoriale, l'employeur participe mais l'adhésion n'est pas obligatoire."},
    {q:"Pour la complémentaire santé, quelle règle s'applique à un fonctionnaire titulaire de la fonction publique d'État ?", o:["Il doit adhérer, sauf cas de dispense prévus par les textes","Il est libre de souscrire ou non","Aucune mutuelle ne lui est proposée","Il adhère seulement s'il travaille à temps plein"], e:"Côté État, la mutuelle est proposée et l'adhésion est obligatoire, avec des dispenses prévues."},
    {q:"Pour la complémentaire santé, quelle est à ce jour la situation d'un agent de la fonction publique hospitalière ?", o:["Cela dépend du déploiement de la réforme, sans obligation générale comme à l'État","Adhésion obligatoire dans tous les hôpitaux","Aucune réforme n'est prévue","Mêmes règles que le secteur privé"], e:"La réforme de la protection sociale complémentaire est en cours de déploiement à l'hôpital."},
    {q:"Lequel de ces prospects choisit librement sa complémentaire santé, sans mutuelle proposée par un employeur ?", o:["Un demandeur d'emploi","Un salarié du privé en CDI","Un fonctionnaire titulaire de l'État","Un agent contractuel de l'État"], e:"Retraités, étudiants sans activité et demandeurs d'emploi ont le choix libre."},
    {q:"Que signifie PSC dans la fonction publique ?", o:["Protection Sociale Complémentaire","Prestation Santé Collective","Plan de Soins Coordonnés","Prévoyance des Services Communaux"], e:"La PSC regroupe principalement la complémentaire santé et la prévoyance."},
    {q:"Que regroupe principalement la PSC ?", o:["La complémentaire santé et la prévoyance","La retraite et le chômage","L'assurance auto et habitation des agents","Les congés et le temps de travail"], e:"Prévoyance : maintien de salaire en cas d'arrêt de travail, invalidité, décès."},
    {q:"De quelle fonction publique relève un agent d'accueil à l'état civil d'une mairie ?", o:["La fonction publique territoriale","La fonction publique d'État","La fonction publique hospitalière","Aucune : c'est un salarié du privé"], e:"Mairies, communautés de communes, départements et régions : fonction publique territoriale."},
    {q:"De quelle fonction publique relève un professeur des écoles ?", o:["La fonction publique d'État","La fonction publique territoriale","La fonction publique hospitalière","Aucune : c'est un salarié du privé"], e:"L'Éducation nationale fait partie de la fonction publique d'État."},
    {q:"De quelle fonction publique relève un inspecteur des finances publiques ?", o:["La fonction publique d'État","La fonction publique territoriale","La fonction publique hospitalière","Aucune : c'est un salarié du privé"], e:"Impôts, préfecture, police nationale, justice, douanes, armées : fonction publique d'État."},
    {q:"De quelle fonction publique relève un aide-soignant titulaire d'un hôpital public ?", o:["La fonction publique hospitalière","La fonction publique d'État","La fonction publique territoriale","Aucune : c'est un salarié du privé"], e:"Les personnels des hôpitaux publics relèvent de la fonction publique hospitalière."}
  ]
};

CONTENU.b3 = {
  essentiel: [
    "Base de remboursement (BR) : le montant sur lequel le régime obligatoire applique son taux. On dit aussi tarif de convention.",
    "Ticket modérateur : la part de la base que le régime obligatoire ne rembourse pas.",
    "Participation forfaitaire de 2 € par consultation et franchises médicales : toujours à la charge de l'assuré.",
    "Dépassement d'honoraires : ce que le médecin facture au-dessus de la base. Ticket modérateur et dépassements peuvent être couverts par la complémentaire.",
    "Hors parcours de soins, les remboursements sont minorés."
  ],
  sections: [
    {t:"Décomposer le prix d'une consultation", h:`
      <table><tr><th>Élément</th><th>Qui paie ?</th></tr>
      <tr><td>Remboursement du régime obligatoire (taux × base)</td><td>Régime obligatoire</td></tr>
      <tr><td>Participation forfaitaire (2 €)</td><td>Toujours l'assuré</td></tr>
      <tr><td>Ticket modérateur (reste de la base)</td><td>Complémentaire, selon la garantie</td></tr>
      <tr><td>Dépassement d'honoraires (au-dessus de la base)</td><td>Complémentaire, selon la garantie</td></tr></table>
      <p>Le régime obligatoire ne calcule pas sur les frais réellement payés, mais sur le <b>tarif de convention</b>, fixé par convention entre les caisses d'assurance maladie et les représentants des professionnels de santé. Chaque acte a sa propre codification et son propre tarif.</p>
      <p><b>Ticket modérateur = tarif de convention − remboursement du régime obligatoire.</b></p>
      <p class="verif">À vérifier : le support assimile « tarif de responsabilité » et tarif de convention, alors qu'une note du formateur réserve le terme aux actes des médecins non conventionnés.</p>`},
    {t:"Ce qui reste toujours à charge", h:`
      <ul><li>La <b>participation forfaitaire</b> : 2 € retenus sur chaque consultation.</li>
      <li>Les <b>franchises médicales</b>.</li></ul>
      <p>La complémentaire ne les rembourse pas. Même avec la meilleure garantie, il reste donc 2 € sur une consultation.</p>
      <p class="note">En chirurgie, les exemples du cours appliquent une participation de 24 € sur les actes lourds ; dans ces exemples, elle est reprise par la complémentaire.</p>`},
    {t:"Les secteurs de médecins", h:`
      <table><tr><th>Médecin</th><th>Honoraires</th><th>Base de remboursement</th></tr>
      <tr><td>Secteur 1</td><td>Tarif de convention</td><td>Pleine</td></tr>
      <tr><td>Secteur 2 avec option tarifaire maîtrisée (OPTAM)</td><td>Dépassements maîtrisés</td><td>Pleine, comme le secteur 1</td></tr>
      <tr><td>Secteur 2 sans option (non-OPTAM)</td><td>Honoraires libres</td><td>Réduite (23 € pour la plupart des consultations)</td></tr></table>
      <p>Dans les tableaux de garanties, on lit <b>DPTAM</b> (Dispositifs de Pratique Tarifaire Maîtrisée) : c'est la famille à laquelle appartient l'OPTAM. La complémentaire rembourse mieux chez un médecin qui y adhère.</p>`},
    {t:"Parcours de soins et affection de longue durée", h:`
      <p>L'assuré déclare un <b>médecin traitant</b>. S'il consulte hors parcours de soins, ses remboursements sont minorés.</p>
      <p>Exceptions (accès direct sans pénalité) : les <b>moins de 16 ans</b>, les <b>gynécologues</b>, les <b>ophtalmologues</b>, les <b>stomatologues</b>.</p>
      <p><b>Affection de longue durée (ALD)</b> : les soins liés à la pathologie sont remboursés à 100 % de la base. Une ALD peut donc réduire le besoin de garanties élevées sur les postes déjà couverts.</p>`},
    {t:"100 % Santé et autres sigles", h:`
      <ul><li><b>100 % Santé</b> : concerne l'optique, le dentaire et l'auditif. Il faut une complémentaire santé pour en bénéficier, et le professionnel doit proposer un devis 100 % Santé lorsqu'il existe.</li>
      <li><b>PMSS</b> : Plafond Mensuel de la Sécurité Sociale, utilisé pour exprimer certaines garanties.</li>
      <li><b>TMGF</b> : Tableau des Montants de Garantie et des Franchises, le tableau des garanties par niveau.</li>
      <li><b>Frais réels</b> : la dépense effectivement payée, plafond de tout remboursement.</li></ul>
      <p>Depuis le 15/10/2023, le régime obligatoire rembourse les soins et prothèses dentaires à 60 % au lieu de 70 %.</p>`}
  ],
  chiffres: [
    ["Participation forfaitaire sur une consultation","2 €"],
    ["Âge en dessous duquel le parcours de soins ne s'applique pas","16 ans"],
    ["Spécialistes en accès direct","Gynécologue, ophtalmologue, stomatologue"],
    ["Prise en charge des soins liés à une ALD","100 % de la base de remboursement"],
    ["Les 3 postes du 100 % Santé","Optique, dentaire, auditif"],
    ["Taux du régime obligatoire en dentaire depuis le 15/10/2023","60 % (70 % avant)"],
    ["Ticket modérateur","Tarif de convention − remboursement du régime obligatoire"]
  ],
  qcm: [
    {q:"Qu'est-ce que la base de remboursement ?", o:["Le montant sur lequel le régime obligatoire applique son taux","Le prix réellement payé par l'assuré","Le montant maximum que peut facturer un médecin","La somme versée par la complémentaire"], e:"Le régime obligatoire calcule sur la base de remboursement (tarif de convention), pas sur les frais réels."},
    {q:"Qu'est-ce que le ticket modérateur ?", o:["La part de la base de remboursement non remboursée par le régime obligatoire","Le dépassement d'honoraires","Un forfait de 2 € par consultation","La part payée par l'employeur"], e:"Ticket modérateur = tarif de convention − remboursement du régime obligatoire."},
    {q:"Quel est le montant de la participation forfaitaire sur une consultation ?", o:["2 €","1 €","5 €","23 €"], e:"2 € sont retenus sur le remboursement de chaque consultation."},
    {q:"La complémentaire rembourse-t-elle la participation forfaitaire de 2 € ?", o:["Non, elle reste toujours à la charge de l'assuré","Oui, dès le niveau 2","Oui, à tous les niveaux","Oui, mais seulement en régime local"], e:"Participation forfaitaire et franchises médicales ne sont pas remboursées par la complémentaire."},
    {q:"Sur une consultation, quels éléments une complémentaire santé peut-elle rembourser ?", o:["Le ticket modérateur et les dépassements d'honoraires","Uniquement le ticket modérateur","La participation forfaitaire et les franchises","Uniquement les dépassements"], e:"Ticket modérateur et dépassements peuvent être pris en charge, selon le niveau de garantie."},
    {q:"Quel type d'honoraires pratique un médecin de secteur 2 sans option tarifaire maîtrisée (non-OPTAM) ?", o:["Des honoraires libres","Le tarif de convention","Des dépassements maîtrisés","Des tarifs fixés par la complémentaire"], e:"Non-OPTAM : honoraires libres, et une base de remboursement réduite."},
    {q:"Quel type d'honoraires pratique un médecin de secteur 2 adhérent à l'option tarifaire maîtrisée (OPTAM) ?", o:["Des dépassements d'honoraires maîtrisés","Aucun dépassement","Des honoraires totalement libres","Des tarifs fixés par la complémentaire"], e:"Il s'engage à limiter ses dépassements ; sa base de remboursement est celle du secteur 1."},
    {q:"Par rapport à un médecin de secteur 1, comment se situe la base de remboursement d'une consultation chez un médecin non-OPTAM ?", o:["Elle est plus faible","Elle est identique","Elle est plus élevée","Elle est égale au prix de la consultation"], e:"Exemple : 23 € au lieu de 30 € pour un généraliste."},
    {q:"Que se passe-t-il pour un assuré qui consulte hors parcours de soins coordonnés ?", o:["Ses remboursements sont minorés","Il n'est pas remboursé du tout","Rien ne change","Sa complémentaire est résiliée"], e:"Hors parcours de soins coordonnés, les remboursements sont minorés."},
    {q:"Lequel de ces spécialistes peut-on consulter directement, sans passer par le médecin traitant et sans être moins bien remboursé ?", o:["Le gynécologue","Le cardiologue","Le dermatologue","Le rhumatologue"], e:"Accès direct : gynécologues, ophtalmologues, stomatologues, et tous les patients de moins de 16 ans."},
    {q:"En dessous de quel âge le parcours de soins coordonnés ne s'applique-t-il pas ?", o:["16 ans","12 ans","18 ans","20 ans"], e:"Les moins de 16 ans sont une exception au parcours de soins."},
    {q:"Comment le régime obligatoire rembourse-t-il les soins liés à une affection de longue durée (ALD) ?", o:["À 100 % de la base de remboursement","À 100 % des frais réels","À 80 % de la base","Comme les autres soins"], e:"100 % de la base, et uniquement pour les soins liés à la pathologie."},
    {q:"Quels postes sont concernés par le 100 % Santé ?", o:["Optique, dentaire, auditif","Optique, hospitalisation, dentaire","Dentaire, médicaments, auditif","Consultations, optique, dentaire"], e:"Le 100 % Santé concerne l'optique, le dentaire et l'auditif."},
    {q:"Quelle condition faut-il remplir pour bénéficier du 100 % Santé ?", o:["Avoir une complémentaire santé","Être en affection de longue durée","Être au régime local","Avoir plus de 60 ans"], e:"Une complémentaire santé est nécessaire ; le professionnel doit proposer un devis 100 % Santé lorsqu'il existe."},
    {q:"Que signifie PMSS ?", o:["Plafond Mensuel de la Sécurité Sociale","Prestation Minimale de Soins de Santé","Plan Mutualisé de Santé Solidaire","Participation Maximale aux Soins Spécialisés"], e:"Le PMSS sert à exprimer certaines garanties."},
    {q:"Comment le tarif de convention d'un acte médical est-il fixé ?", o:["Par convention entre les caisses d'assurance maladie et les représentants des professionnels de santé","Librement par chaque médecin","Par les complémentaires santé","Par l'employeur de l'assuré"], e:"Chaque acte a sa codification et son tarif, fixés par convention."},
    {q:"Qu'est-ce que le TMGF ?", o:["Le Tableau des Montants de Garantie et des Franchises","Le Tarif Médical Général Forfaitaire","Le Taux Moyen de Garantie Familiale","Le Ticket Modérateur Garanti Forfaitaire"], e:"C'est le tableau qui donne les garanties poste par poste et niveau par niveau."},
    {q:"Depuis le 15/10/2023, quel est le taux du régime obligatoire sur les soins et prothèses dentaires ?", o:["60 %","70 %","65 %","80 %"], e:"Il est passé de 70 % à 60 %."},
    {q:"Même avec le niveau de garantie le plus élevé, que reste-t-il toujours à la charge de l'assuré sur une consultation ?", o:["Les 2 € de participation forfaitaire","Le ticket modérateur","Rien","10 % de la base"], e:"La participation forfaitaire n'est jamais remboursée."}
  ]
};

CONTENU.b4 = {
  essentiel: [
    "Généraliste : 30 €. Spécialiste : 26,50 € en consultation classique, 31,50 € en suivi régulier.",
    "Chez un médecin non-OPTAM, la base tombe à 23 € pour la plupart des consultations.",
    "Optique : base de 0,15 €, autant dire que tout repose sur la complémentaire.",
    "Dentaire : couronne 120 €, semestre d'orthodontie 193,50 €. Aide auditive : 400 € par oreille.",
    "Hôpital : frais de séjour à 80 %, forfait journalier de 23 € par jour."
  ],
  sections: [
    {t:"Consultations", h:`
      <table><tr><th>Consultation</th><th>Secteur 1 et OPTAM</th><th>Non-OPTAM</th></tr>
      <tr><td>Généraliste</td><td>30 €</td><td>23 €</td></tr>
      <tr><td>Spécialiste, consultation classique</td><td>26,50 €</td><td>23 €</td></tr>
      <tr><td>Spécialiste, suivi régulier</td><td>31,50 €</td><td>23 €</td></tr>
      <tr><td>Gynécologue médical, suivi régulier</td><td>40 €</td><td>23 €</td></tr>
      <tr><td>Ophtalmologue, consultation classique</td><td>26,50 €</td><td>23 €</td></tr>
      <tr><td>Pédiatre, enfant de 0 à 2 ans</td><td>40 €</td><td>34,50 €</td></tr>
      <tr><td>Pédiatre, enfant de 2 à 6 ans</td><td>35 €</td><td>23 €</td></tr>
      <tr><td>Pédiatre, enfant de 6 ans et plus</td><td>31,50 €</td><td>23 €</td></tr>
      <tr><td>Cardiologue, consultation classique</td><td>31,50 €</td><td>23 €</td></tr>
      <tr><td>Cardiologue, consultation spécifique</td><td>52,50 €</td><td>47,73 €</td></tr></table>
      <p class="note">Secteur 1 et secteur 2 OPTAM ont toujours la même base.</p>`},
    {t:"Ce que verse le régime obligatoire", h:`
      <p>70 % de la base (90 % en régime local), moins 2 € de participation forfaitaire.</p>
      <table><tr><th>Médecin</th><th>Base</th><th>Régime général</th><th>Régime local</th></tr>
      <tr><td>Généraliste secteur 1</td><td>30 €</td><td>19 €</td><td>25 €</td></tr>
      <tr><td>Spécialiste secteur 1 ou OPTAM</td><td>31,50 €</td><td>20,05 €</td><td>26,35 €</td></tr>
      <tr><td>Spécialiste non-OPTAM</td><td>23 €</td><td>14,10 €</td><td>18,70 €</td></tr>
      <tr><td>Cardiologue OPTAM</td><td>52,50 €</td><td>34,75 €</td><td>45,25 €</td></tr>
      <tr><td>Cardiologue non-OPTAM</td><td>47,73 €</td><td>31,41 €</td><td>40,96 €</td></tr></table>
      <p class="verif">À vérifier : pour le régime local, le support affiche 27,35 € (spécialiste) et 41,96 € (cardiologue non-OPTAM). Le calcul 90 % − 2 € donne 26,35 € et 40,96 €.</p>`},
    {t:"Dentaire", h:`
      <table><tr><th>Acte</th><th>Base</th></tr>
      <tr><td>Consultation chez le chirurgien-dentiste</td><td>23 €</td></tr>
      <tr><td>Détartrage</td><td>28,92 €</td></tr>
      <tr><td>Couronne</td><td>120 €, remboursée à 60 %</td></tr>
      <tr><td>Orthodontie avant 16 ans</td><td>193,50 € par semestre, 6 semestres au maximum</td></tr></table>
      <p>Implant et pilier ne sont pas remboursés par le régime obligatoire ; seule la prothèse posée dessus l'est.</p>`},
    {t:"Optique et audition", h:`
      <ul><li><b>Optique</b> : base de 0,15 €, remboursée à 60 % (90 % en régime local), soit 0,09 €.</li>
      <li><b>Aide auditive</b> : 60 % d'un tarif fixé à 400 € par oreille, soit 240 €. La base passe à 1 400 € pour un enfant ou un patient souffrant d'un handicap visuel.</li></ul>`},
    {t:"Médicaments", h:`
      <table><tr><th>Taux du régime obligatoire</th><th>Catégorie</th></tr>
      <tr><td>100 %</td><td>Irremplaçable et particulièrement coûteux</td></tr>
      <tr><td>65 %</td><td>Service médical rendu majeur ou important</td></tr>
      <tr><td>30 %</td><td>Service médical rendu modéré</td></tr>
      <tr><td>15 %</td><td>Service médical rendu faible ou insuffisant</td></tr>
      <tr><td>0 %</td><td>Service médical non reconnu</td></tr>
      <tr><td>60 %</td><td>Petit appareillage (pansements…)</td></tr></table>`},
    {t:"Hospitalisation", h:`
      <ul><li><b>Frais de séjour</b> : 80 % de la base en général, 100 % dans certains cas (actes lourds, affection de longue durée, maternité…) et pour le régime local.</li>
      <li><b>Forfait journalier hospitalier</b> : 23 € par jour, du jour d'entrée au jour de sortie inclus. Non remboursé par le régime obligatoire, sauf régime local.</li></ul>`}
  ],
  chiffres: [
    ["Généraliste, secteur 1","30 €"],
    ["Spécialiste, consultation classique","26,50 €"],
    ["Spécialiste, suivi régulier","31,50 €"],
    ["Gynécologue médical, suivi régulier","40 €"],
    ["Pédiatre : 0-2 ans / 2-6 ans / 6 ans et plus","40 € / 35 € / 31,50 €"],
    ["Cardiologue : classique / spécifique","31,50 € / 52,50 €"],
    ["Consultation chez un médecin non-OPTAM (cas général)","23 €"],
    ["Détartrage","28,92 €"],
    ["Couronne dentaire","120 € à 60 %"],
    ["Semestre d'orthodontie avant 16 ans","193,50 €"],
    ["Base de remboursement en optique","0,15 € à 60 %"],
    ["Aide auditive, par oreille","400 € à 60 %, soit 240 €"],
    ["Forfait journalier hospitalier","23 € par jour"],
    ["Frais de séjour à l'hôpital","80 % de la base"]
  ],
  qcm: [
    {q:"Quelle est la base de remboursement d'une consultation chez un généraliste de secteur 1 ?", o:["30 €","23 €","26,50 €","25 €"], e:"30 € en secteur 1 et OPTAM, 23 € chez un non-OPTAM."},
    {q:"Base de remboursement d'un spécialiste en consultation classique (secteur 1) ?", o:["26,50 €","30 €","31,50 €","23 €"], e:"26,50 € en consultation classique, 31,50 € en suivi régulier."},
    {q:"Base de remboursement d'un spécialiste en suivi régulier (secteur 1 ou OPTAM) ?", o:["31,50 €","26,50 €","30 €","40 €"], e:"31,50 € pour un suivi régulier."},
    {q:"Base de remboursement d'un gynécologue médical en suivi régulier (secteur 1 ou OPTAM) ?", o:["40 €","31,50 €","35 €","52,50 €"], e:"40 €."},
    {q:"Base de remboursement d'un pédiatre pour un enfant de 2 à 6 ans (secteur 1) ?", o:["35 €","40 €","31,50 €","30 €"], e:"40 € de 0 à 2 ans, 35 € de 2 à 6 ans, 31,50 € à partir de 6 ans."},
    {q:"Base de remboursement d'une consultation spécifique de cardiologue (secteur 1 ou OPTAM) ?", o:["52,50 €","47,73 €","31,50 €","40 €"], e:"52,50 € ; 47,73 € chez un non-OPTAM."},
    {q:"Pour une consultation chez un spécialiste non-OPTAM, quelle base de remboursement le régime obligatoire retient-il ?", o:["23 €","26,50 €","31,50 €","30 €"], e:"23 € pour la plupart des consultations chez un non-OPTAM."},
    {q:"Pour une même consultation, comment se compare la base de remboursement d'un médecin de secteur 1 et celle d'un médecin de secteur 2 OPTAM ?", o:["Elle est identique","Elle est plus élevée en secteur 1","Elle est plus élevée chez le médecin OPTAM","Elle est libre chez le médecin OPTAM"], e:"Secteur 1 et OPTAM partagent la même base ; seul le non-OPTAM est pénalisé."},
    {q:"Quelle est la base de remboursement d'un détartrage ?", o:["28,92 €","23 €","30 €","43,38 €"], e:"28,92 €."},
    {q:"Quelle est la base de remboursement d'une couronne dentaire ?", o:["120 €","107,50 €","193,50 €","400 €"], e:"120 €, remboursés à 60 % par le régime obligatoire, soit 72 €."},
    {q:"Quelle est la base de remboursement d'un semestre d'orthodontie commencé avant 16 ans ?", o:["193,50 €","120 €","387 €","150 €"], e:"193,50 € par semestre."},
    {q:"Pour un traitement d'orthodontie commencé avant 16 ans, combien de semestres le régime obligatoire prend-il en charge au maximum ?", o:["6","4","8","10"], e:"6 semestres, pour un traitement commencé avant le 16e anniversaire et avec accord préalable."},
    {q:"Quelle est la base de remboursement du régime obligatoire en optique ?", o:["0,15 €","15 €","2,84 €","60 €"], e:"0,15 €, remboursés à 60 %, soit 0,09 €. D'où l'importance de la complémentaire."},
    {q:"Quel tarif par oreille sert de base au remboursement du régime obligatoire pour une aide auditive d'adulte ?", o:["400 €","950 €","240 €","1 400 €"], e:"60 % de 400 €, soit 240 € par oreille."},
    {q:"À quel taux le régime obligatoire rembourse-t-il un médicament au service médical rendu majeur ou important ?", o:["65 %","100 %","30 %","70 %"], e:"100 % irremplaçable, 65 % majeur ou important, 30 % modéré, 15 % faible."},
    {q:"À quel taux le régime obligatoire rembourse-t-il un médicament au service médical rendu modéré ?", o:["30 %","15 %","65 %","50 %"], e:"30 % pour un service médical rendu modéré, 15 % s'il est faible ou insuffisant."},
    {q:"Quel est le montant du forfait journalier hospitalier ?", o:["23 €","20 €","24 €","30 €"], e:"23 € par jour, du jour d'entrée au jour de sortie inclus."},
    {q:"En régime général, quel pourcentage des frais de séjour à l'hôpital le régime obligatoire rembourse-t-il dans le cas courant ?", o:["80 %","70 %","60 %","100 %"], e:"80 %, et 100 % dans certains cas ou pour le régime local."},
    {q:"Combien le régime obligatoire verse-t-il pour une consultation de généraliste à 30 € (secteur 1, régime général) ?", o:["19 €","21 €","28 €","17 €"], e:"70 % × 30 € = 21 €, moins 2 € de participation forfaitaire = 19 €.", calc:true},
    {q:"Lors de la pose d'un implant dentaire, que rembourse le régime obligatoire ?", o:["Uniquement la prothèse posée sur l'implant","L'implant et le pilier","Rien du tout","L'implant, mais pas la prothèse"], e:"Implant et pilier ne sont pas pris en charge ; seule la prothèse l'est."}
  ]
};

CONTENU.b5 = {
  essentiel: [
    "Étape 1 : identifier le médecin (secteur 1, OPTAM ou non-OPTAM) pour trouver la base et la bonne ligne de garantie.",
    "Étape 2 : part du régime obligatoire = taux × base, moins 2 € de participation.",
    "Étape 3 : part de la complémentaire = (% du niveau − % du régime obligatoire) × base.",
    "Étape 4 : reste à charge = prix − part du régime obligatoire − part de la complémentaire.",
    "Toujours vérifier la limite des frais réels : la complémentaire ne verse jamais plus que ce qui manque."
  ],
  sections: [
    {t:"Lire la garantie", h:`
      <p>Sur les honoraires, la garantie est un pourcentage de la base, <b>part du régime obligatoire incluse</b>. Les honoraires médicaux en soins courants :</p>
      <table><tr><th>Médecin</th><th>Niveau 1</th><th>Niveau 2</th><th>Niveau 3</th><th>Niveau 4</th></tr>
      <tr><td>Avec option tarifaire maîtrisée (ou secteur 1)</td><td>100 %</td><td>150 %</td><td>170 %</td><td>300 %</td></tr>
      <tr><td>Sans option (non-OPTAM)</td><td>100 %</td><td>130 %</td><td>150 %</td><td>200 %</td></tr></table>
      <p>Pour isoler la part de la complémentaire, on retire le taux du régime obligatoire : 150 % − 70 % = 80 % en régime général ; 150 % − 90 % = 60 % en régime local.</p>`},
    {t:"La méthode pas à pas", h:`
      <p>Spécialiste OPTAM, consultation à 50 €, base 31,50 €, niveau 2 (150 %), régime général.</p>
      <table><tr><th>Étape</th><th>Calcul</th><th>Résultat</th></tr>
      <tr><td>Régime obligatoire</td><td>31,50 × 70 % − 2 €</td><td>20,05 €</td></tr>
      <tr><td>Complémentaire</td><td>31,50 × 80 %</td><td>25,20 €</td></tr>
      <tr><td>Reste à charge</td><td>50 − 20,05 − 25,20</td><td>4,75 €</td></tr></table>`},
    {t:"Le raccourci", h:`
      <p>Pour le total remboursé, appliquer directement le pourcentage du niveau à la base, puis retirer les 2 € :</p>
      <p><b>31,50 × 150 % = 47,25 € ; 47,25 − 2 = 45,25 € ; reste à charge 50 − 45,25 = 4,75 €.</b></p>`},
    {t:"La limite des frais réels", h:`
      <p>Si le pourcentage du niveau donne plus que le prix payé, la complémentaire s'arrête au prix. Il ne reste alors que les 2 €.</p>
      <p class="note">Gynécologue OPTAM à 65 €, base 40 €, niveau 3 (170 %) : 170 % × 40 = 68 €, plus que le prix. Le régime obligatoire verse 26 €, la complémentaire 37 € (65 − 28), et il reste 2 €.</p>`},
    {t:"Les garanties en euros", h:`
      <p>Certaines garanties sont des <b>forfaits</b> (médecine douce, chambre particulière, implant, monture…). Le calcul est direct : reste à charge = prix − forfait, sans jamais rembourser plus que le prix.</p>
      <p>En optique et en audition, le forfait inclut la part du régime obligatoire : 0,09 € pour une paire de lunettes, 240 € par aide auditive d'adulte.</p>`},
    {t:"Le cas de la chirurgie", h:`
      <p>Sur les honoraires de chirurgie des exemples du cours, le régime obligatoire rembourse 100 % de la base moins 24 € de participation. La complémentaire verse la différence entre le pourcentage du niveau et ce que le régime obligatoire a réellement payé : elle reprend donc les 24 €.</p>
      <p class="note">Hernie discale, 1 200 €, base 285,10 €, niveau 2 (170 %) : régime obligatoire 261,10 € ; complémentaire 285,10 × 170 % − 261,10 = 223,57 € ; reste 715,33 €.</p>`}
  ],
  chiffres: [
    ["Honoraires, médecin avec option : niveaux 1 à 4","100 % / 150 % / 170 % / 300 %"],
    ["Honoraires, médecin sans option : niveaux 1 à 4","100 % / 130 % / 150 % / 200 %"],
    ["Part de la complémentaire pour 150 % en régime général","80 % de la base"],
    ["Part de la complémentaire pour 150 % en régime local","60 % de la base"],
    ["Formule du reste à charge","Prix − part du régime obligatoire − part de la complémentaire"],
    ["Raccourci","Base × % du niveau − 2 €"],
    ["Part du régime obligatoire sur une paire de lunettes","0,09 €"]
  ],
  qcm: [
    {q:"Dans quel ordre faut-il mener le calcul d'un remboursement de consultation ?", o:["Médecin et base, part du régime obligatoire, part de la complémentaire, reste à charge","Reste à charge, part de la complémentaire, base","Part de la complémentaire, puis part du régime obligatoire","Prix, dépassement, base, taux"], e:"On identifie d'abord le médecin pour connaître la base et la ligne de garantie, puis on enchaîne régime obligatoire, complémentaire et reste à charge."},
    {q:"Un assuré du régime général consulte un spécialiste OPTAM (base de remboursement 31,50 €). Combien le régime obligatoire lui verse-t-il ?", o:["20,05 €","22,05 €","31,50 €","29,50 €"], e:"31,50 × 70 % = 22,05 €, moins 2 € de participation = 20,05 €.", calc:true},
    {q:"Un assuré du régime général a une garantie de 150 % de la base de remboursement. Quelle part de la base la complémentaire verse-t-elle ?", o:["80 % de la base","150 % de la base","50 % de la base","30 % de la base"], e:"150 % − 70 % du régime obligatoire = 80 %.", calc:true},
    {q:"Un assuré du régime local d'Alsace-Moselle a une garantie de 150 % de la base de remboursement. Quelle part de la base la complémentaire verse-t-elle ?", o:["60 % de la base","80 % de la base","50 % de la base","150 % de la base"], e:"150 % − 90 % du régime obligatoire = 60 %.", calc:true},
    {q:"Un assuré du régime général, garanti au niveau 2 (150 % de la base), consulte un spécialiste OPTAM (base 31,50 €). Combien touche-t-il au total, régime obligatoire et complémentaire réunis ?", o:["45,25 €","47,25 €","43,25 €","31,50 €"], e:"31,50 × 150 % = 47,25 €, moins 2 € = 45,25 €.", calc:true},
    {q:"Un assuré du régime général, garanti au niveau 2 (150 % de la base), paie 48 € chez un spécialiste OPTAM (base 31,50 €). Quel est son reste à charge ?", o:["2,75 €","0,75 €","4,75 €","16,50 €"], e:"Total remboursé : 47,25 − 2 = 45,25 €. Reste : 48 − 45,25 = 2,75 € (0,75 € de dépassement + 2 € de participation).", calc:true},
    {q:"Un assuré du régime général, garanti au niveau 3 (170 % de la base), paie 65 € chez un gynécologue OPTAM (base 40 €). Combien la complémentaire verse-t-elle ?", o:["37 €","40 €","42 €","39 €"], e:"170 % × 40 = 68 €, plus que le prix. La complémentaire s'arrête aux frais réels : 65 − 28 (70 % de 40) = 37 €. Il reste les 2 €.", calc:true},
    {q:"Une garantie exprimée en % de la base donnerait un remboursement supérieur au prix payé par l'assuré. Que se passe-t-il ?", o:["Le remboursement est limité aux frais réels","L'assuré touche plus que sa dépense","La complémentaire ne verse rien","Le régime obligatoire réduit sa part"], e:"Aucun remboursement ne peut dépasser la dépense réelle."},
    {q:"Une séance de médecine douce coûte 60 € et la garantie prévoit un forfait de 50 € par séance. Quel est le reste à charge ?", o:["10 €","0 €","60 €","50 €"], e:"Garantie forfaitaire : 60 − 50 = 10 €.", calc:true},
    {q:"En régime général, combien le régime obligatoire rembourse-t-il sur une paire de lunettes (base 0,15 € à 60 %) ?", o:["0,09 €","0,15 €","9 €","60 €"], e:"60 % × 0,15 € = 0,09 €.", calc:true},
    {q:"Une couronne coûte 554 € (base 120 €, remboursée à 60 % par le régime obligatoire). L'assuré est garanti au niveau 2, soit 200 % de la base. Combien la complémentaire verse-t-elle ?", o:["168 €","240 €","120 €","72 €"], e:"Régime obligatoire : 60 % × 120 = 72 €. Complémentaire : 200 % × 120 − 72 = 168 €.", calc:true},
    {q:"Une aide auditive d'adulte coûte 1 565 €. Au niveau 1, la garantie est de 400 € par oreille, part du régime obligatoire incluse. Quel est le reste à charge ?", o:["1 165 €","1 325 €","1 405 €","925 €"], e:"Régime obligatoire : 60 % × 400 = 240 €. Complémentaire : 400 − 240 = 160 €. Reste : 1 565 − 400 = 1 165 €.", calc:true},
    {q:"En soins courants, quel pourcentage de la base le niveau 3 prévoit-il pour les honoraires d'un médecin avec option tarifaire maîtrisée ?", o:["170 %","150 %","200 %","130 %"], e:"Avec option : 100 %, 150 %, 170 %, 300 %."},
    {q:"En soins courants, quel pourcentage de la base le niveau 4 prévoit-il pour les honoraires d'un médecin sans option tarifaire maîtrisée ?", o:["200 %","300 %","150 %","400 %"], e:"Sans option : 100 %, 130 %, 150 %, 200 %."},
    {q:"Pour une opération de chirurgie, la base est de 285,10 €, remboursée à 100 % moins 24 € de participation. Combien le régime obligatoire verse-t-il ?", o:["261,10 €","285,10 €","199,57 €","309,10 €"], e:"285,10 × 100 % − 24 = 261,10 €.", calc:true}
  ]
};

CONTENU.b6 = {
  essentiel: [
    "Chaque exercice se résout avec les 4 étapes : médecin et base, régime obligatoire, complémentaire, reste à charge.",
    "Suivi régulier chez un spécialiste : base de 31,50 €. Non-OPTAM : 23 €.",
    "Régime local : 90 % au lieu de 70 %, la part de la complémentaire diminue d'autant.",
    "Penser à la limite des frais réels dès que la garantie est généreuse.",
    "Les 2 € de participation restent à charge dans tous les cas de consultation."
  ],
  sections: [
    {t:"Exercice corrigé 1 : dermatologue, régime général", h:`
      <p>Suivi régulier chez une dermatologue, coordonné avec le médecin traitant. Consultation à 59 €. Niveau 3, régime général.</p>
      <table><tr><th>Question</th><th>Réponse</th></tr>
      <tr><td>Médecin</td><td>Secteur 2 OPTAM</td></tr>
      <tr><td>Base</td><td>31,50 €</td></tr>
      <tr><td>Régime obligatoire</td><td>70 % × 31,50 = 22,05 € − 2 € = 20,05 €</td></tr>
      <tr><td>Complémentaire</td><td>Niveau 3 avec option : 170 %, soit 100 % de la base = 31,50 €</td></tr>
      <tr><td>Reste à charge</td><td>59 − (20,05 + 31,50) = 7,45 €</td></tr></table>`},
    {t:"Exercice corrigé 2 : ophtalmologue, régime local", h:`
      <p>Consultation chez une ophtalmologue dans le parcours de soins, à 46 €. Niveau 3, régime local.</p>
      <table><tr><th>Question</th><th>Réponse</th></tr>
      <tr><td>Médecin</td><td>Secteur 2 non-OPTAM</td></tr>
      <tr><td>Base</td><td>23 €</td></tr>
      <tr><td>Régime obligatoire</td><td>90 % × 23 = 20,70 € − 2 € = 18,70 €</td></tr>
      <tr><td>Complémentaire</td><td>Niveau 3 sans option : 150 %, soit 60 % de la base = 13,80 €</td></tr>
      <tr><td>Reste à charge</td><td>46 − (18,70 + 13,80) = 13,50 €</td></tr></table>`},
    {t:"Garanties utiles pour s'entraîner", h:`
      <table><tr><th>Poste</th><th>Niveau 1</th><th>Niveau 2</th><th>Niveau 3</th><th>Niveau 4</th></tr>
      <tr><td>Honoraires, avec option</td><td>100 %</td><td>150 %</td><td>170 %</td><td>300 %</td></tr>
      <tr><td>Honoraires, sans option</td><td>100 %</td><td>130 %</td><td>150 %</td><td>200 %</td></tr>
      <tr><td>Chirurgie, avec option</td><td>100 %</td><td>170 %</td><td>220 %</td><td>400 %</td></tr>
      <tr><td>Prothèse dentaire</td><td>100 %</td><td>200 %</td><td>250 %</td><td>350 %</td></tr>
      <tr><td>Orthodontie avant 16 ans</td><td>100 %</td><td>200 %</td><td>300 %</td><td>400 %</td></tr>
      <tr><td>Aide auditive adulte, par oreille</td><td>400 €</td><td>500 €</td><td>750 €</td><td>1 000 €</td></tr>
      <tr><td>Implant</td><td>–</td><td>100 €</td><td>300 €</td><td>600 €</td></tr>
      <tr><td>Chambre particulière avec nuitée</td><td>–</td><td>35 € / jour</td><td>65 € / jour</td><td>90 € / jour</td></tr>
      <tr><td>Séance de médecine douce</td><td>–</td><td>50 €</td><td>50 €</td><td>60 €</td></tr>
      <tr><td>Prescriptions non remboursées, par an</td><td>–</td><td>40 €</td><td>50 €</td><td>100 €</td></tr></table>
      <p class="note">Chaque question du QCM rappelle la garantie à utiliser : inutile de connaître ce tableau par cœur pour s'entraîner.</p>
      <p class="verif">À vérifier : sur le support, l'exemple d'orthodontie au niveau 1 affiche un reste à charge de 760,50 € pour un semestre à 900 € ; le calcul donne 706,50 €.</p>`}
  ],
  chiffres: [
    ["Exercice 1 (dermatologue OPTAM à 59 €, niveau 3) : reste à charge","7,45 €"],
    ["Exercice 2 (ophtalmologue non-OPTAM à 46 €, niveau 3, régime local) : reste à charge","13,50 €"],
    ["Régime obligatoire sur une couronne (base 120 €)","72 €"],
    ["Régime obligatoire sur une aide auditive d'adulte","240 € par oreille"],
    ["Régime obligatoire sur un semestre d'orthodontie","193,50 €"]
  ],
  qcm: [
    {q:"Dermatologue secteur 2 OPTAM, suivi régulier, consultation à 59 €. Base 31,50 €, niveau 3 (170 %), régime général. Quel est le reste à charge ?", o:["7,45 €","5,45 €","27,50 €","9,45 €"], e:"Régime obligatoire : 22,05 − 2 = 20,05 €. Complémentaire : 100 % × 31,50 = 31,50 €. Reste : 59 − 51,55 = 7,45 €.", calc:true},
    {q:"Ophtalmologue non-OPTAM à 46 €. Base 23 €, niveau 3 (150 %), régime local. Quel est le reste à charge ?", o:["13,50 €","11,50 €","16,10 €","23 €"], e:"Régime obligatoire : 90 % × 23 = 20,70 − 2 = 18,70 €. Complémentaire : 60 % × 23 = 13,80 €. Reste : 46 − 32,50 = 13,50 €.", calc:true},
    {q:"Médecin secteur 2 OPTAM à 60 €. Base 31,50 €, niveau 3 (170 %), régime général. Quel est le reste à charge ?", o:["8,45 €","6,45 €","28,50 €","10,45 €"], e:"Total : 31,50 × 170 % = 53,55 − 2 = 51,55 €. Reste : 60 − 51,55 = 8,45 €.", calc:true},
    {q:"Cardiologue OPTAM à 85 €. Base 52,50 €, niveau 2 (150 %), régime général. Quel est le reste à charge ?", o:["8,25 €","6,25 €","32,50 €","10,25 €"], e:"Total : 52,50 × 150 % = 78,75 − 2 = 76,75 €. Reste : 85 − 76,75 = 8,25 €.", calc:true},
    {q:"Cardiologue OPTAM à 90 €. Base 52,50 €, niveau 3 (170 %), régime général. Quel est le reste à charge ?", o:["2,75 €","0,75 €","13,25 €","37,50 €"], e:"Régime obligatoire : 36,75 − 2 = 34,75 €. Complémentaire : 100 % × 52,50 = 52,50 €. Reste : 90 − 87,25 = 2,75 €.", calc:true},
    {q:"Gynécologue OPTAM à 65 €. Base 40 €, niveau 1 (100 %), régime général. Quel est le reste à charge ?", o:["27 €","25 €","37 €","39 €"], e:"Régime obligatoire : 28 − 2 = 26 €. Complémentaire : 30 % × 40 = 12 €. Reste : 65 − 38 = 27 €.", calc:true},
    {q:"Ophtalmologue OPTAM à 44 €. Base 31,50 €, niveau 1 (100 %), régime général. Quel est le reste à charge ?", o:["14,50 €","12,50 €","23,95 €","2 €"], e:"Régime obligatoire : 20,05 €. Complémentaire : 30 % × 31,50 = 9,45 €. Reste : 44 − 29,50 = 14,50 €.", calc:true},
    {q:"Généraliste secteur 1 à 30 €. Niveau 1 (100 %), régime général. Quel est le reste à charge ?", o:["2 €","0 €","9 €","11 €"], e:"Régime obligatoire : 21 − 2 = 19 €. Complémentaire : 9 €. Reste : la participation de 2 €.", calc:true},
    {q:"Couronne céramo-métallique à 554 €. Base 120 € à 60 %, niveau 3 (250 %). Quel est le reste à charge ?", o:["254 €","326 €","182 €","314 €"], e:"Régime obligatoire : 72 €. Complémentaire : 250 % × 120 − 72 = 228 €. Reste : 554 − 300 = 254 €.", calc:true},
    {q:"Semestre d'orthodontie d'un enfant à 900 €. Base 193,50 € remboursée à 100 %, niveau 3 (300 %). Quel est le reste à charge ?", o:["319,50 €","126 €","513 €","706,50 €"], e:"Total remboursé : 300 % × 193,50 = 580,50 €. Reste : 900 − 580,50 = 319,50 €.", calc:true},
    {q:"Chirurgie d'une hernie discale, honoraires 1 200 €. Base 285,10 € à 100 % moins 24 €, niveau 2 (170 %). Quel est le reste à charge ?", o:["715,33 €","739,33 €","914,90 €","691,33 €"], e:"Régime obligatoire : 261,10 €. Complémentaire : 285,10 × 170 % − 261,10 = 223,57 €. Reste : 1 200 − 484,67 = 715,33 €.", calc:true},
    {q:"Chirurgie de la cataracte, honoraires 700 €. Base 271,70 € à 100 % moins 24 €, niveau 4 (400 %). Quel est le reste à charge ?", o:["0 €","24 €","102,26 €","386,80 €"], e:"400 % × 271,70 = 1 086,80 €, plus que le prix. La complémentaire s'arrête aux frais réels : 700 − 247,70 = 452,30 €. Rien ne reste.", calc:true},
    {q:"Deux nuits en chambre particulière, 150 € au total. Niveau 3 : 65 € par jour. Quel est le reste à charge ?", o:["20 €","85 €","80 €","0 €"], e:"2 × 65 = 130 €. Reste : 150 − 130 = 20 €.", calc:true},
    {q:"Séance d'ostéopathie à 60 € et traitement homéopathique à 70 €. Niveau 3 : 50 € par séance et 50 € de prescriptions non remboursées. Quel est le reste à charge ?", o:["30 €","40 €","80 €","0 €"], e:"50 + 50 = 100 € remboursés. Reste : 130 − 100 = 30 €.", calc:true},
    {q:"Pose d'un implant à 1 500 €. Niveau 3 : forfait de 300 €. Quel est le reste à charge ?", o:["1 200 €","1 400 €","900 €","1 128 €"], e:"L'implant n'est pas remboursé par le régime obligatoire : 1 500 − 300 = 1 200 €.", calc:true},
    {q:"Aide auditive d'adulte à 1 565 €. Niveau 3 : 750 € par oreille, part du régime obligatoire incluse. Quel est le reste à charge ?", o:["815 €","575 €","1 055 €","1 325 €"], e:"Le forfait de 750 € inclut les 240 € du régime obligatoire. Reste : 1 565 − 750 = 815 €.", calc:true}
  ]
};
