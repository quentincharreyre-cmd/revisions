/* Partie C – Garanties santé.
   Convention : dans chaque question, la PREMIÈRE proposition est la bonne ; l'appli mélange à l'affichage.
   Chaque énoncé doit se comprendre seul (les questions sont tirées au hasard) : jamais « Et… », « Même… » ni phrase à compléter.
   calc:true = question de calcul ; v:true = point à vérifier avec le formateur. */
window.CONTENU = window.CONTENU || {};

CONTENU.c1 = {
  essentiel: [
    "Les garanties de soins courants s'expriment en % de la base de remboursement, part du régime obligatoire incluse.",
    "Honoraires médicaux : 100 / 150 / 170 / 300 % chez un médecin DPTAM, 100 / 130 / 150 / 200 % chez un non-DPTAM.",
    "Auxiliaires médicaux, analyses, appareillage, transport et frais thermaux suivent la grille 100 / 130 / 150 / 300 %.",
    "Psychologues référencés par le régime obligatoire et médicaments : 100 % de la base à tous les niveaux.",
    "La complémentaire intervient dès qu'un soin est prescrit et pris en charge par le régime obligatoire."
  ],
  sections: [
    {t:"Le tableau des soins courants", h:`
      <table><tr><th>Poste</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Généralistes et spécialistes DPTAM (radiologues compris)</td><td>100 %</td><td>150 %</td><td>170 %</td><td>300 %</td></tr>
      <tr><td>Généralistes et spécialistes non-DPTAM</td><td>100 %</td><td>130 %</td><td>150 %</td><td>200 %</td></tr>
      <tr><td>Auxiliaires médicaux</td><td>100 %</td><td>130 %</td><td>150 %</td><td>300 %</td></tr>
      <tr><td>Psychologues référencés par le régime obligatoire</td><td>100 %</td><td>100 %</td><td>100 %</td><td>100 %</td></tr>
      <tr><td>Médicaments prescrits et remboursés</td><td>100 %</td><td>100 %</td><td>100 %</td><td>100 %</td></tr>
      <tr><td>Analyses et examens de laboratoire</td><td>100 %</td><td>130 %</td><td>150 %</td><td>300 %</td></tr>
      <tr><td>Appareillage hors 100 % Santé (hors optique, dentaire, audio)</td><td>100 %</td><td>130 %</td><td>150 %</td><td>300 %</td></tr>
      <tr><td>Frais de transport médicaux</td><td>100 %</td><td>130 %</td><td>150 %</td><td>300 %</td></tr>
      <tr><td>Cures thermales : frais thermaux</td><td>100 %</td><td>130 %</td><td>150 %</td><td>300 %</td></tr>
      <tr><td>Cures thermales : hébergement et transport (par an, sur justificatifs)</td><td>100 %</td><td>100 % + 80 €</td><td>100 % + 100 €</td><td>100 % + 185 €</td></tr></table>
      <p class="note">Les pourcentages sont exprimés en % de la base de remboursement et incluent la part du régime obligatoire. Tout est limité aux frais réels.</p>`},
    {t:"Ce qui suit la même grille", h:`
      <ul><li>Les actes de biologie (prises de sang, analyses d'urine…).</li>
      <li>Les actes d'imagerie (radiologie, scanner, échographie…).</li>
      <li>Les frais d'auxiliaires médicaux : infirmiers, kinés, orthophonistes, orthoptistes, pédicures-podologues…</li>
      <li>L'appareillage hors dentaire, optique et audio : fauteuil roulant, semelles…</li>
      <li>Les transports, s'ils sont prescrits et acceptés par le régime obligatoire.</li>
      <li>Les cures thermales, si le régime obligatoire les accepte.</li></ul>
      <p>Le Code de la santé publique classe les professions de santé en trois catégories : professions médicales, professions de la pharmacie et auxiliaires médicaux.</p>`},
    {t:"DPTAM ou non : comment le savoir ?", h:`
      <p>DPTAM signifie Dispositifs de Pratique Tarifaire Maîtrisée ; l'OPTAM en fait partie. Le médecin DPTAM s'engage à limiter ses dépassements d'honoraires, le non-DPTAM n'y adhère pas.</p>
      <p><b>Comment le savoir ?</b> Le médecin doit l'afficher dans sa salle d'attente.</p>
      <p class="note">À niveau égal, la complémentaire rembourse mieux un médecin DPTAM : c'est un argument pour orienter le client.</p>`},
    {t:"Matériel médical 100 % Santé", h:`
      <p>Certains véhicules pour personnes en situation de handicap (en location de courte durée) et les prothèses capillaires de classe II : <b>frais réels dans la limite des prix limites de vente</b> fixés par la réglementation, à tous les niveaux.</p>`},
    {t:"Exemples du cours (régime général)", h:`
      <table><tr><th>Consultation</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Gynécologue OPTAM, 65 € (base 40 €)</td><td>27 €</td><td>7 €</td><td>2 €</td><td>2 €</td></tr>
      <tr><td>Ophtalmologue OPTAM, 44 € (base 31,50 €)</td><td>14,50 €</td><td>2 €</td><td>2 €</td><td>2 €</td></tr>
      <tr><td>Cardiologue OPTAM, 90 € (base 52,50 €)</td><td>39,50 €</td><td>13,25 €</td><td>2,75 €</td><td>2 €</td></tr></table>
      <p class="note">Les montants sont les restes à charge. Les 2 € restants correspondent à la participation forfaitaire, jamais remboursée.</p>`}
  ],
  chiffres: [
    ["Honoraires médicaux DPTAM, niveaux 1 à 4","100 / 150 / 170 / 300 %"],
    ["Honoraires médicaux non-DPTAM, niveaux 1 à 4","100 / 130 / 150 / 200 %"],
    ["Auxiliaires médicaux, analyses, transport, niveaux 1 à 4","100 / 130 / 150 / 300 %"],
    ["Psychologues référencés par le régime obligatoire","100 % à tous les niveaux"],
    ["Cure thermale : hébergement et transport, niveaux 2 à 4","100 % + 80 € / + 100 € / + 185 €"],
    ["Où vérifier qu'un médecin est DPTAM","Affichage en salle d'attente"]
  ],
  qcm: [
    {q:"En soins courants, quel pourcentage de la base le niveau 2 prévoit-il pour les honoraires d'un médecin DPTAM ?", o:["150 %","130 %","170 %","100 %"], e:"DPTAM : 100 %, 150 %, 170 %, 300 %."},
    {q:"En soins courants, quel pourcentage de la base le niveau 3 prévoit-il pour les honoraires d'un médecin non-DPTAM ?", o:["150 %","170 %","130 %","200 %"], e:"Non-DPTAM : 100 %, 130 %, 150 %, 200 %."},
    {q:"En soins courants, quel pourcentage de la base le niveau 4 prévoit-il pour les honoraires d'un médecin DPTAM ?", o:["300 %","200 %","400 %","250 %"], e:"300 % chez un médecin DPTAM au niveau 4, contre 200 % chez un non-DPTAM."},
    {q:"Comment sont remboursées les séances chez un psychologue référencé par le régime obligatoire, selon le niveau de garantie ?", o:["100 % de la base à tous les niveaux","100 %, 130 %, 150 %, 300 % selon le niveau","Un forfait de 50 € par séance","Elles ne sont pas remboursées"], e:"Le psychologue référencé par le régime obligatoire est remboursé à 100 % de la base quel que soit le niveau. Hors référencement, il relève du forfait médecine douce."},
    {q:"Au niveau 3, quel pourcentage de la base est prévu pour les séances de kinésithérapie ?", o:["150 %","170 %","130 %","100 %"], e:"Les kinés sont des auxiliaires médicaux : 100 %, 130 %, 150 %, 300 %."},
    {q:"Lequel de ces professionnels est un auxiliaire médical ?", o:["L'orthophoniste","Le dermatologue","Le pharmacien","Le chirurgien-dentiste"], e:"Auxiliaires médicaux : infirmiers, kinés, orthophonistes, orthoptistes, pédicures-podologues, audioprothésistes, opticiens…"},
    {q:"Au niveau 4, quel est le remboursement prévu pour les frais d'hébergement et de transport d'une cure thermale acceptée par le régime obligatoire ?", o:["100 % de la base + 185 € par an","100 % de la base + 100 € par an","300 % de la base","Un forfait de 185 € par cure"], e:"Niveaux 2 à 4 : 100 % de la base + 80 €, + 100 €, + 185 € par an et par bénéficiaire, sur justificatifs."},
    {q:"Comment un client peut-il savoir si son médecin adhère aux dispositifs de pratique tarifaire maîtrisée (DPTAM) ?", o:["Le médecin doit l'afficher dans sa salle d'attente","En le demandant à sa complémentaire après la consultation","C'est inscrit sur sa carte Vitale","Tous les spécialistes sont DPTAM"], e:"L'information doit être affichée dans la salle d'attente."},
    {q:"Comment sont pris en charge les véhicules pour personnes en situation de handicap et les prothèses capillaires du panier 100 % Santé ?", o:["Frais réels dans la limite des prix limites de vente, à tous les niveaux","100 %, 130 %, 150 %, 300 % de la base selon le niveau","Ils ne sont pas pris en charge","Un forfait annuel de 300 €"], e:"Matériel médical 100 % Santé : frais réels dans la limite des prix limites de vente réglementaires."},
    {q:"À quelle condition un transport médical est-il remboursé par la complémentaire ?", o:["Il doit être prescrit et accepté par le régime obligatoire","Il doit être réalisé en ambulance","Il doit dépasser 50 km","Aucune condition"], e:"Les frais de transport sont remboursés s'ils sont prescrits et acceptés par le régime obligatoire."},
    {q:"Un assuré du régime général, garanti au niveau 2 (150 % de la base), paie 65 € chez un gynécologue OPTAM (base 40 €). Quel est son reste à charge ?", o:["7 €","5 €","25 €","27 €"], e:"Régime obligatoire : 28 − 2 = 26 €. Complémentaire : 150 % × 40 − 28 = 32 €. Reste : 65 − 58 = 7 €.", calc:true},
    {q:"Un assuré du régime général, garanti au niveau 4 (300 % de la base), paie 90 € chez un cardiologue OPTAM (base 52,50 €). Quel est son reste à charge ?", o:["2 €","0 €","2,75 €","13,25 €"], e:"300 % × 52,50 = 157,50 €, plus que le prix : la complémentaire complète jusqu'aux frais réels. Il ne reste que la participation forfaitaire de 2 €.", calc:true},
    {q:"Un assuré du régime général, garanti au niveau 2 (150 % de la base), paie 44 € chez un ophtalmologue OPTAM (base 31,50 €). Quel est son reste à charge ?", o:["2 €","0 €","4,25 €","14,50 €"], e:"150 % × 31,50 = 47,25 €, plus que le prix. La complémentaire s'arrête aux frais réels : il reste les 2 € de participation.", calc:true},
    {q:"Quelles sont les trois catégories de professions de santé selon le Code de la santé publique ?", o:["Professions médicales, professions de la pharmacie, auxiliaires médicaux","Médecins, chirurgiens, infirmiers","Secteur 1, secteur 2, non conventionnés","Généralistes, spécialistes, paramédicaux libéraux"], e:"Le Code de la santé publique distingue professions médicales, professions de la pharmacie et professions d'auxiliaires médicaux."}
  ]
};

CONTENU.c2 = {
  essentiel: [
    "Tous les médicaments reconnus par le régime obligatoire ET prescrits sont remboursés à 100 % de la base, à tous les niveaux.",
    "Le taux du régime obligatoire dépend du service médical rendu : 100 %, 65 %, 30 %, 15 % ou 0 %.",
    "Quel que soit ce taux, la complémentaire complète jusqu'à 100 % de la base.",
    "Les médicaments non remboursés mais prescrits relèvent du forfait « prescriptions non prises en charge » (niveaux 2 à 4).",
    "Les franchises médicales restent à la charge de l'assuré."
  ],
  sections: [
    {t:"Le taux du régime obligatoire", h:`
      <p>Les médicaments vendus en pharmacie sont classés selon leur niveau de prise en charge :</p>
      <table><tr><th>Taux</th><th>Catégorie</th></tr>
      <tr><td>100 %</td><td>Irremplaçable et particulièrement coûteux</td></tr>
      <tr><td>65 %</td><td>Service médical rendu majeur ou important</td></tr>
      <tr><td>30 %</td><td>Service médical rendu modéré</td></tr>
      <tr><td>15 %</td><td>Service médical rendu faible ou insuffisant</td></tr>
      <tr><td>0 %</td><td>Service médical non reconnu</td></tr>
      <tr><td>60 %</td><td>Petit appareillage (pansements…)</td></tr></table>`},
    {t:"Ce que verse la complémentaire", h:`
      <p>Dans toutes les formules, la complémentaire rembourse <b>100 % de la base</b>, part du régime obligatoire incluse. Peu importe le taux du régime obligatoire : dès que le médicament est reconnu et prescrit, il est pris en charge à 100 %.</p>
      <table><tr><th>Médicament à 10 €</th><th>Régime obligatoire</th><th>Complémentaire</th></tr>
      <tr><td>Remboursé à 65 %</td><td>6,50 €</td><td>3,50 €</td></tr>
      <tr><td>Remboursé à 30 %</td><td>3 €</td><td>7 €</td></tr>
      <tr><td>Remboursé à 15 %</td><td>1,50 €</td><td>8,50 €</td></tr></table>`},
    {t:"Et les médicaments non remboursés ?", h:`
      <p>Un médicament prescrit mais non pris en charge par le régime obligatoire n'entre pas dans cette garantie. Il relève du forfait <b>prescriptions non prises en charge</b> du chapitre médecine douce : 40 €, 50 € ou 100 € par an selon le niveau, rien au niveau 1.</p>`}
  ],
  chiffres: [
    ["Remboursement des médicaments reconnus et prescrits","100 % de la base, à tous les niveaux"],
    ["Taux du régime obligatoire : service médical rendu majeur ou important","65 %"],
    ["Taux du régime obligatoire : service médical rendu modéré","30 %"],
    ["Taux du régime obligatoire : service médical rendu faible","15 %"],
    ["Taux du régime obligatoire : petit appareillage","60 %"],
    ["Médicaments prescrits non remboursés, niveaux 2 à 4","Forfait de 40 € / 50 € / 100 € par an"]
  ],
  qcm: [
    {q:"Comment la complémentaire rembourse-t-elle un médicament prescrit et reconnu par le régime obligatoire ?", o:["À 100 % de la base, à tous les niveaux","À 100 %, 130 %, 150 % ou 300 % selon le niveau","Uniquement à partir du niveau 2","Selon un forfait annuel"], e:"Dans toutes les formules, les médicaments reconnus et prescrits sont remboursés à 100 % de la base."},
    {q:"Quelles sont les deux conditions pour qu'un médicament soit remboursé par la garantie médicaments ?", o:["Être reconnu par le régime obligatoire et prescrit","Être prescrit et coûter plus de 10 €","Être générique et prescrit","Être acheté dans une pharmacie partenaire"], e:"Reconnu par la Sécurité sociale ET prescrit : il est alors pris en charge à 100 %, quel que soit son taux."},
    {q:"Un médicament de 10 € est remboursé à 30 % par le régime obligatoire. Combien la complémentaire verse-t-elle ?", o:["7 €","3 €","10 €","0 €"], e:"La complémentaire complète jusqu'à 100 % de la base : 10 − 3 = 7 €.", calc:true},
    {q:"Un médicament de 20 € est remboursé à 65 % par le régime obligatoire. Combien la complémentaire verse-t-elle ?", o:["7 €","13 €","20 €","6,50 €"], e:"Régime obligatoire : 13 €. Complémentaire : 20 − 13 = 7 €.", calc:true},
    {q:"À quel taux le régime obligatoire rembourse-t-il un médicament irremplaçable et particulièrement coûteux ?", o:["100 %","65 %","80 %","90 %"], e:"100 % pour les médicaments irremplaçables et particulièrement coûteux."},
    {q:"À quel taux le régime obligatoire rembourse-t-il un médicament au service médical rendu faible ou insuffisant ?", o:["15 %","30 %","0 %","10 %"], e:"15 % pour un service médical rendu faible ou insuffisant."},
    {q:"À quel taux le régime obligatoire rembourse-t-il le petit appareillage, comme les pansements ?", o:["60 %","65 %","30 %","100 %"], e:"60 % pour le petit appareillage."},
    {q:"Un client se voit prescrire un médicament non remboursé par la Sécurité sociale. Quelle garantie peut intervenir ?", o:["Le forfait « prescriptions non prises en charge » du bloc médecine douce","La garantie médicaments à 100 % de la base","Aucune garantie","La garantie soins courants à 150 %"], e:"Les médicaments prescrits mais non remboursés relèvent du forfait annuel de 40 €, 50 € ou 100 € selon le niveau."},
    {q:"Un médicament reconnu et prescrit est remboursé à 15 % par le régime obligatoire. Que reste-t-il à la charge d'un assuré au niveau 1 ?", o:["Rien, hors franchise médicale","85 % du prix","15 % du prix","Tout le prix"], e:"Même au niveau 1, la complémentaire complète jusqu'à 100 % de la base. Seule la franchise médicale reste due."}
  ]
};

CONTENU.c3 = {
  essentiel: [
    "Médecine douce : 2 séances à 50 € (niv. 2), 3 à 50 € (niv. 3), 3 à 60 € (niv. 4) par an et par bénéficiaire. Rien au niveau 1.",
    "Le praticien doit être enregistré au répertoire RPPS ou ADELI.",
    "Prescriptions non prises en charge (médicaments, homéopathie, vaccins, contraception, ostéodensitométrie) : 40 / 50 / 100 € par an.",
    "Vaccin antigrippe : frais réels à tous les niveaux, y compris le niveau 1.",
    "Naissance bienvenue : forfait de 100 / 120 / 200 € pour une naissance ou l'adoption d'un enfant de moins de 11 ans."
  ],
  sections: [
    {t:"Le forfait médecine douce", h:`
      <table><tr><th>Garantie (par an et par bénéficiaire)</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Séances de médecine douce</td><td>–</td><td>2 × 50 €</td><td>3 × 50 €</td><td>3 × 60 €</td></tr>
      <tr><td>Prescriptions non prises en charge par le régime obligatoire</td><td>–</td><td>40 €</td><td>50 €</td><td>100 €</td></tr>
      <tr><td>Vaccin antigrippe</td><td>Frais réels</td><td>Frais réels</td><td>Frais réels</td><td>Frais réels</td></tr></table>
      <p>Pratiques couvertes : <b>ostéopathie, chiropractie, psychologie, psychothérapie, psychomotricité, acupuncture, diététique, pédicurie-podologie</b>. L'homéopathe est aussi cité parmi les praticiens pris en charge.</p>`},
    {t:"Qui peut pratiquer ?", h:`
      <p>La séance doit être faite par un professionnel enregistré dans un répertoire officiel :</p>
      <ul><li><b>RPPS</b> : Répertoire Partagé des Professionnels intervenant dans le système de Santé.</li>
      <li><b>ADELI</b> : Automatisation DEs LIstes, l'ancien registre des professionnels de santé.</li></ul>`},
    {t:"Les prescriptions non prises en charge", h:`
      <p>Dépenses prescrites par un professionnel de santé mais non remboursées par le régime obligatoire :</p>
      <ul><li>médicaments et médicaments homéopathiques prescrits ;</li>
      <li>vaccins non remboursés ;</li>
      <li>moyens contraceptifs non remboursés ;</li>
      <li>examen d'ostéodensitométrie non pris en charge.</li></ul>
      <p>Le vaccin antigrippe à part : il est remboursé aux frais réels, même au niveau 1.</p>`},
    {t:"Naissance bienvenue", h:`
      <p>Forfait versé en cas de naissance ou d'adoption d'un enfant de <b>moins de 11 ans</b> : rien au niveau 1, puis <b>100 €, 120 €, 200 €</b>.</p>
      <p class="note">Pour les assurés de 55 ans et plus sans enfant à charge, cette garantie est automatiquement masquée des documents, comme l'optique enfant et l'orthodontie.</p>`},
    {t:"Exemple : ostéopathe et homéopathie", h:`
      <p>Une séance d'ostéopathie à 60 € et un traitement homéopathique prescrit à 70 €, soit 130 € :</p>
      <table><tr><th></th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Remboursé</td><td>0 €</td><td>90 €</td><td>100 €</td><td>130 €</td></tr>
      <tr><td>Reste à charge</td><td>130 €</td><td>40 €</td><td>30 €</td><td>0 €</td></tr></table>
      <p class="note">En découverte : identifier les pratiques, le nombre de séances par an et les médicaments non remboursés.</p>`}
  ],
  chiffres: [
    ["Séances de médecine douce au niveau 2","2 séances à 50 € par an"],
    ["Séances de médecine douce au niveau 3","3 séances à 50 € par an"],
    ["Séances de médecine douce au niveau 4","3 séances à 60 € par an"],
    ["Prescriptions non prises en charge, niveaux 2 à 4","40 € / 50 € / 100 € par an"],
    ["Vaccin antigrippe","Frais réels, tous niveaux"],
    ["Naissance bienvenue, niveaux 2 à 4","100 € / 120 € / 200 €"],
    ["Âge limite de l'enfant adopté pour le forfait naissance","Moins de 11 ans"]
  ],
  qcm: [
    {q:"Combien de séances de médecine douce le niveau 3 rembourse-t-il par an et par bénéficiaire, et à quel montant ?", o:["3 séances à 50 €","2 séances à 50 €","3 séances à 60 €","4 séances à 40 €"], e:"Niveau 2 : 2 × 50 €. Niveau 3 : 3 × 50 €. Niveau 4 : 3 × 60 €."},
    {q:"Que prévoit le niveau 4 pour les séances de médecine douce ?", o:["3 séances à 60 € par an et par bénéficiaire","3 séances à 50 € par an","2 séances à 60 € par an","Un nombre illimité de séances à 50 €"], e:"Au niveau 4 : 3 séances à 60 €, soit 180 € par an et par bénéficiaire."},
    {q:"Que prévoit le niveau 1 pour la médecine douce ?", o:["Rien","1 séance à 50 € par an","2 séances à 50 € par an","100 % de la base"], e:"La médecine douce n'est pas couverte au niveau 1, sauf le vaccin antigrippe aux frais réels."},
    {q:"Dans quel répertoire le praticien de médecine douce doit-il être enregistré pour que la séance soit remboursée ?", o:["Le RPPS ou le répertoire ADELI","Le registre du commerce","La liste des partenaires du réseau de soins","Aucun"], e:"RPPS : Répertoire Partagé des Professionnels de Santé. ADELI : Automatisation DEs LIstes."},
    {q:"Laquelle de ces pratiques fait partie de la garantie médecine douce ?", o:["L'ostéopathie","La sophrologie","La naturopathie","La réflexologie"], e:"Pratiques couvertes : ostéopathie, chiropractie, psychologie, psychothérapie, psychomotricité, acupuncture, diététique, pédicurie-podologie."},
    {q:"Comment le vaccin antigrippe est-il pris en charge par la complémentaire ?", o:["Aux frais réels, à tous les niveaux","Dans le forfait de 40 à 100 € des prescriptions non remboursées","Uniquement à partir du niveau 2","Il n'est pas pris en charge"], e:"Le vaccin antigrippe est remboursé aux frais réels, y compris au niveau 1."},
    {q:"Quel est le forfait annuel prévu au niveau 3 pour les prescriptions non prises en charge par le régime obligatoire (homéopathie, vaccins, contraception…) ?", o:["50 €","40 €","100 €","120 €"], e:"40 €, 50 € et 100 € aux niveaux 2, 3 et 4."},
    {q:"Lequel de ces frais entre dans le forfait « prescriptions non prises en charge par le régime obligatoire » ?", o:["Un moyen contraceptif prescrit mais non remboursé","Une consultation chez un généraliste","Une séance d'ostéopathie","Une paire de lunettes"], e:"Médicaments, homéopathie, vaccins, contraceptifs prescrits mais non remboursés, et examen d'ostéodensitométrie."},
    {q:"Quel montant le forfait naissance bienvenue prévoit-il au niveau 4 ?", o:["200 €","120 €","100 €","300 €"], e:"Naissance bienvenue : rien au niveau 1, puis 100 €, 120 €, 200 €."},
    {q:"Pour ouvrir droit au forfait naissance bienvenue, quel âge maximum l'enfant adopté peut-il avoir ?", o:["Moins de 11 ans","Moins de 3 ans","Moins de 16 ans","Moins de 18 ans"], e:"Le forfait est versé pour la naissance ou l'adoption d'un enfant de moins de 11 ans."},
    {q:"Un assuré au niveau 3 consulte un ostéopathe (60 €) et achète un traitement homéopathique prescrit (70 €). Quel est son reste à charge ?", o:["30 €","40 €","80 €","0 €"], e:"Séance : 50 € remboursés. Homéopathie : forfait de 50 €. Total 100 €, reste 130 − 100 = 30 €.", calc:true},
    {q:"Un assuré au niveau 2 fait 3 séances d'ostéopathie à 55 € dans l'année. Combien la complémentaire lui rembourse-t-elle au total ?", o:["100 €","150 €","110 €","165 €"], e:"Le niveau 2 prévoit 2 séances à 50 € par an : 100 €. La 3e séance n'est pas couverte.", calc:true},
    {q:"Pour quels assurés la garantie naissance bienvenue est-elle automatiquement masquée des documents ?", o:["Les assurés de 55 ans et plus sans enfant à charge","Les assurés de plus de 40 ans","Les assurés au niveau 1","Les assurés du régime local"], e:"Optique enfant, naissance bienvenue et orthodontie sont masquées pour les 55 ans et plus sans enfant à charge."}
  ]
};

CONTENU.c4 = {
  essentiel: [
    "Un équipement (monture + 2 verres) tous les 2 ans, ou chaque année pour un enfant de moins de 16 ans ou si la vue évolue.",
    "Le régime obligatoire rembourse 60 % d'une base de 0,15 € : la complémentaire porte presque tout.",
    "Panier 100 % Santé (classe A) : frais réels dans la limite des prix limites de vente, à tous les niveaux.",
    "Chez un opticien Sévéane, les verres sont intégralement pris en charge dès le niveau 2, parmi une sélection.",
    "Ailleurs, un forfait « monture + 2 verres » s'applique : 110 / 150 / 170 € en verres simples, 200 / 230 / 250 € sinon (adulte)."
  ],
  sections: [
    {t:"Les professionnels de l'optique", h:`
      <table><tr><th>Professionnel</th><th>Rôle</th></tr>
      <tr><td>Ophtalmologiste</td><td>Médecin des yeux : examens, diagnostic, prescriptions, chirurgie. L'original de l'ordonnance reste valable 3 ans pour un renouvellement.</td></tr>
      <tr><td>Opticien</td><td>Paramédical : réalise les lunettes et délivre les lentilles sur ordonnance. Il peut renouveler des lunettes sans nouvelle ordonnance après un contrôle de la vue.</td></tr>
      <tr><td>Orthoptiste</td><td>Paramédical : rééducation visuelle sur prescription. Il commence à être autorisé à prescrire certains verres ou lentilles.</td></tr></table>`},
    {t:"Ce que couvre la garantie, et à quel rythme", h:`
      <ul><li>Couvert : montures, verres, tous les types de lentilles, chirurgie des défauts visuels.</li>
      <li>Exclu : verres et lentilles non correcteurs (lunettes de soleil sans correction, par exemple).</li></ul>
      <p><b>Fréquence</b> : une paire de lunettes tous les 2 ans par bénéficiaire, sauf évolution de la vue ou enfant de moins de 16 ans (une par an). On compte <b>de date à date</b>. Le forfait lentilles est annuel et se compte <b>par année civile</b>.</p>
      <p><b>Régime obligatoire</b> : uniquement pour astigmatisme, myopie, hypermétropie, presbytie et amblyopie. Base de 0,15 €, remboursée à 60 % (90 % en régime local).</p>`},
    {t:"Verres et classes d'équipement", h:`
      <ul><li><b>Verres unifocaux</b> : corrigent un seul type de vision (loin ou près).</li>
      <li><b>Verres progressifs ou multifocaux</b> : plusieurs types de vision, champ variable sur la hauteur du verre.</li></ul>
      <table><tr><th>Depuis le 01/01/2020</th><th>Monture</th><th>Verres</th></tr>
      <tr><td>Classe A, panier 100 % Santé</td><td>17 modèles adultes, 10 enfants, 2 coloris, 30 € maximum</td><td>Prix plafonnés, amincis, antireflet, antirayures</td></tr>
      <tr><td>Classe B, tarifs libres</td><td>Prise en charge selon le contrat, dans la limite de 100 €</td><td>Tarif non plafonné</td></tr></table>`},
    {t:"Le tableau des garanties hors 100 % Santé", h:`
      <table><tr><th>Adulte</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Monture</td><td>100 % BR</td><td>65 €</td><td>100 €</td><td>100 €</td></tr>
      <tr><td>Verres chez un opticien Sévéane</td><td>100 % BR</td><td colspan="3">Prise en charge intégrale parmi une sélection</td></tr>
      <tr><td>Autre opticien : monture + 2 verres simples</td><td>100 % BR</td><td>110 €</td><td>150 €</td><td>170 €</td></tr>
      <tr><td>Autre opticien : monture + 2 verres complexes</td><td>100 % BR</td><td>200 €</td><td>230 €</td><td>250 €</td></tr></table>
      <table><tr><th>Enfant</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Monture</td><td>100 % BR</td><td>30 €</td><td>50 €</td><td>100 €</td></tr>
      <tr><td>Verres chez un opticien Sévéane</td><td>100 % BR</td><td colspan="3">Prise en charge intégrale parmi une sélection</td></tr>
      <tr><td>Autre opticien : monture + 2 verres simples</td><td>100 % BR</td><td>75 €</td><td>100 €</td><td>155 €</td></tr>
      <tr><td>Autre opticien : monture + 2 verres complexes</td><td>100 % BR</td><td>200 €</td><td>200 €</td><td>200 €</td></tr></table>
      <table><tr><th>Autres garanties</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Lentilles, opticien Sévéane (par an)</td><td>100 % BR</td><td>80 €</td><td>95 €</td><td>155 €</td></tr>
      <tr><td>Lentilles, autre opticien (par an)</td><td>100 % BR</td><td>65 €</td><td>80 €</td><td>145 €</td></tr>
      <tr><td>Opération des défauts visuels (2 forfaits sur la durée du contrat)</td><td>–</td><td>155 €</td><td>230 €</td><td>460 €</td></tr></table>
      <p class="note">Chez un opticien Sévéane mais hors sélection, le remboursement se calcule sur la base d'un verre de la sélection. Les lentilles sont couvertes qu'elles soient remboursées ou non par le régime obligatoire.</p>`},
    {t:"Exemple : 700 € chez un opticien Sévéane", h:`
      <p>Monture à 100 € et verres progressifs de la sélection à 600 € :</p>
      <table><tr><th></th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Reste à charge</td><td>699,85 €</td><td>35 €</td><td>0 €</td><td>0 €</td></tr></table>
      <p class="note">Au niveau 2, seule la monture n'est pas entièrement couverte (65 € sur 100 €). Le client peut aussi envoyer son devis pour connaître son reste à charge exact avant d'acheter.</p>`}
  ],
  chiffres: [
    ["Fréquence de renouvellement des lunettes (adulte)","Tous les 2 ans, de date à date"],
    ["Fréquence pour un enfant de moins de 16 ans","1 équipement par an"],
    ["Comptage du forfait lentilles","Par année civile"],
    ["Base de remboursement du régime obligatoire","0,15 € à 60 %"],
    ["Validité de l'ordonnance pour un renouvellement","3 ans"],
    ["Monture classe A (100 % Santé)","30 € maximum"],
    ["Monture classe B : plafond de prise en charge","100 €"],
    ["Monture adulte, niveaux 2 à 4","65 € / 100 € / 100 €"],
    ["Autre opticien, monture + verres simples (adulte), niveaux 2 à 4","110 € / 150 € / 170 €"],
    ["Autre opticien, monture + verres complexes (adulte), niveaux 2 à 4","200 € / 230 € / 250 €"],
    ["Lentilles chez Sévéane, niveaux 2 à 4","80 € / 95 € / 155 €"],
    ["Chirurgie des défauts visuels, niveaux 2 à 4","155 € / 230 € / 460 €"]
  ],
  qcm: [
    {q:"À quelle fréquence un adulte peut-il faire rembourser une paire de lunettes, hors évolution de la vue ?", o:["Une fois tous les 2 ans","Une fois par an","Une fois tous les 3 ans","Sans limite"], e:"Un équipement tous les 2 ans, de date à date. Un enfant de moins de 16 ans y a droit chaque année."},
    {q:"Jusqu'à quel âge un enfant peut-il faire rembourser une paire de lunettes chaque année ?", o:["Jusqu'à 16 ans non révolus","Jusqu'à 11 ans","Jusqu'à 18 ans","Jusqu'à 20 ans"], e:"Pour un enfant de moins de 16 ans, l'équipement est remboursé une fois par an."},
    {q:"Comment se calcule la période de renouvellement des lunettes, et celle du forfait lentilles ?", o:["Lunettes de date à date, lentilles par année civile","Les deux par année civile","Les deux de date à date","Lunettes par année civile, lentilles de date à date"], e:"On raisonne de date à date pour les lunettes, et par année civile pour les lentilles."},
    {q:"Lequel de ces équipements est exclu de la garantie optique ?", o:["Des lunettes de soleil sans correction","Des lentilles de contact correctrices","Une chirurgie de la myopie","Des verres progressifs"], e:"La garantie exclut les verres et lentilles non correcteurs."},
    {q:"Combien de temps l'original d'une ordonnance de lunettes reste-t-il valable pour un renouvellement ?", o:["3 ans","1 an","2 ans","5 ans"], e:"L'original de l'ordonnance reste valable 3 ans pour un renouvellement."},
    {q:"Quel professionnel peut renouveler des lunettes sans nouvelle ordonnance, après un contrôle de la vue ?", o:["L'opticien","L'orthoptiste","Le pharmacien","Le médecin généraliste"], e:"L'opticien peut renouveler des lunettes sans nouvelle ordonnance en réalisant un contrôle de la vue."},
    {q:"Quel est le prix maximum d'une monture du panier 100 % Santé (classe A) ?", o:["30 €","50 €","65 €","100 €"], e:"Classe A : au moins 17 modèles adultes et 10 enfants, en 2 coloris, à 30 € maximum."},
    {q:"Pour une monture de classe B (tarifs libres), dans quelle limite la prise en charge s'applique-t-elle ?", o:["100 €","30 €","150 €","Aucune limite"], e:"Classe B : monture prise en charge selon le contrat, dans la limite de 100 €."},
    {q:"Chez un opticien du réseau Sévéane, comment sont pris en charge les verres à partir du niveau 2 ?", o:["Intégralement, parmi une sélection de verres","À 150 % de la base","Par un forfait de 110 €","Ils ne sont pas pris en charge"], e:"Dès le niveau 2 : prise en charge intégrale, part du régime obligatoire incluse, parmi une sélection Sévéane."},
    {q:"Quel est le forfait prévu au niveau 3 pour une monture adulte hors 100 % Santé ?", o:["100 €","65 €","50 €","150 €"], e:"Monture adulte : 100 % BR, 65 €, 100 €, 100 €."},
    {q:"Chez un opticien hors réseau, quel forfait le niveau 2 prévoit-il pour un adulte achetant une monture et deux verres simples ?", o:["110 €, monture comprise","200 €, monture comprise","65 € plus le prix des verres","150 €, monture comprise"], e:"Verres simples hors réseau : 110 €, 150 €, 170 €. Verres complexes : 200 €, 230 €, 250 €."},
    {q:"Chez un opticien hors réseau, quel forfait le niveau 4 prévoit-il pour un adulte achetant une monture et deux verres progressifs ?", o:["250 €, monture comprise","170 €, monture comprise","460 €, monture comprise","100 € plus le prix des verres"], e:"Verres hors verres simples, adulte : 200 €, 230 €, 250 €."},
    {q:"Quel forfait annuel le niveau 4 prévoit-il pour des lentilles achetées chez un opticien Sévéane ?", o:["155 €","145 €","95 €","200 €"], e:"Lentilles Sévéane : 80 €, 95 €, 155 €. Autres opticiens : 65 €, 80 €, 145 €."},
    {q:"Quel montant le niveau 3 prévoit-il pour une opération des défauts visuels, et combien de fois ?", o:["230 €, 2 forfaits par bénéficiaire sur la durée du contrat","230 € une fois par an","155 €, sans limite","460 €, une seule fois"], e:"Chirurgie des défauts visuels : 155 €, 230 €, 460 €, avec 2 forfaits par bénéficiaire sur la durée du contrat."},
    {q:"En régime général, combien le régime obligatoire rembourse-t-il sur une paire de lunettes ?", o:["0,09 €","0,15 €","9 €","60 % du prix"], e:"60 % d'une base de 0,15 € = 0,09 €. D'où le poids de la complémentaire en optique."},
    {q:"Un adulte au niveau 4 achète chez un opticien Sévéane une monture à 100 € et des verres progressifs de la sélection à 600 €. Quel est son reste à charge ?", o:["0 €","35 €","150 €","450 €"], e:"Monture : 100 € couverts au niveau 4. Verres de la sélection : pris en charge intégralement. Rien ne reste.", calc:true},
    {q:"Un adulte au niveau 3 achète chez un opticien hors réseau une monture et deux verres simples pour 280 €. Quel est son reste à charge ?", o:["130 €","180 €","50 €","0 €"], e:"Forfait hors réseau, verres simples, niveau 3 : 150 €, monture comprise. Reste : 280 − 150 = 130 €.", calc:true}
  ]
};

CONTENU.c5 = {
  essentiel: [
    "Une aide auditive par oreille, remboursée une fois tous les 4 ans (de date à date).",
    "Régime obligatoire : 60 % d'un tarif de 400 € par oreille, soit 240 €. Tarif porté à 1 400 € pour un enfant ou un patient atteint d'un handicap visuel.",
    "Classe 1 (100 % Santé) : prix plafonné à 950 € par oreille, frais réels pris en charge. Classe 2 : prix libre.",
    "Hors 100 % Santé, adulte : 400 / 500 / 750 / 1 000 € par oreille, part du régime obligatoire incluse.",
    "Pour l'audio seulement, l'adulte a plus de 20 ans."
  ],
  sections: [
    {t:"Les règles de la garantie", h:`
      <p>En cas de déficit auditif, la garantie prend en charge <b>un appareil par oreille sur une période de 4 ans</b>, de date à date.</p>
      <table><tr><th></th><th>Classe 1 (100 % Santé)</th><th>Classe 2 (tarifs libres)</th></tr>
      <tr><td>Prix</td><td>Plafonné à 950 € par oreille</td><td>Non plafonné</td></tr>
      <tr><td>Régime obligatoire</td><td colspan="2">60 % d'un tarif fixé à 400 € par oreille, soit 240 €</td></tr>
      <tr><td>Complémentaire</td><td>Frais réels dans la limite des prix limites de vente</td><td>Selon le niveau</td></tr></table>
      <p class="note">Pour un patient de plus de 20 ans atteint de cécité (handicap visuel), la base passe de 400 € à 1 400 €.</p>`},
    {t:"Le tableau des garanties", h:`
      <table><tr><th>Par oreille, part du régime obligatoire incluse</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Aide auditive adulte</td><td>400 €</td><td>500 €</td><td>750 €</td><td>1 000 €</td></tr>
      <tr><td>Aide auditive enfant ou patient atteint d'un handicap visuel</td><td>1 400 €</td><td>1 600 €</td><td>1 700 €</td><td>1 700 €</td></tr>
      <tr><td>Piles et accessoires</td><td>100 % BR</td><td>130 % BR</td><td>150 % BR</td><td>300 % BR</td></tr>
      <tr><td>Diminution du coût chez un audioprothésiste Sévéane</td><td>Inclus</td><td>Inclus</td><td>Inclus</td><td>Inclus</td></tr></table>
      <p>Adulte = patient de plus de 20 ans ; enfant = 20 ans et moins. Cette définition ne vaut que pour les audioprothèses.</p>`},
    {t:"Exemple : appareil adulte à 1 565 €", h:`
      <table><tr><th></th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Régime obligatoire</td><td>240 €</td><td>240 €</td><td>240 €</td><td>240 €</td></tr>
      <tr><td>Complémentaire</td><td>160 €</td><td>260 €</td><td>510 €</td><td>760 €</td></tr>
      <tr><td>Reste à charge</td><td>1 165 €</td><td>1 065 €</td><td>815 €</td><td>565 €</td></tr></table>
      <p class="note">Le forfait du niveau inclut les 240 € du régime obligatoire : la complémentaire verse le forfait moins 240 €.</p>`}
  ],
  chiffres: [
    ["Fréquence de prise en charge d'une aide auditive","1 par oreille tous les 4 ans"],
    ["Tarif de base du régime obligatoire, adulte","400 € par oreille, à 60 %"],
    ["Part du régime obligatoire, adulte","240 € par oreille"],
    ["Tarif de base, enfant ou handicap visuel","1 400 € par oreille"],
    ["Plafond de prix de la classe 1 (100 % Santé)","950 € par oreille"],
    ["Aide auditive adulte, niveaux 1 à 4","400 / 500 / 750 / 1 000 €"],
    ["Âge limite « enfant » en audio","20 ans et moins"]
  ],
  qcm: [
    {q:"À quelle fréquence la garantie prend-elle en charge une aide auditive ?", o:["Un appareil par oreille tous les 4 ans","Un appareil par oreille tous les 2 ans","Un appareil pour les deux oreilles par an","Sans limite de fréquence"], e:"Un appareil par oreille sur une période de 4 ans, de date à date."},
    {q:"Quel est le prix maximum d'une aide auditive du panier 100 % Santé (classe 1) ?", o:["950 € par oreille","400 € par oreille","1 400 € par oreille","1 700 € par oreille"], e:"Classe 1 : prix plafonné à 950 € par oreille. Classe 2 : prix libre."},
    {q:"Combien le régime obligatoire rembourse-t-il pour une aide auditive d'adulte ?", o:["240 € par oreille (60 % de 400 €)","400 € par oreille","950 € par oreille","60 % du prix payé"], e:"60 % d'un tarif fixé à 400 € par oreille, que l'appareil soit en classe 1 ou en classe 2."},
    {q:"Pour quel patient la base de remboursement d'une aide auditive passe-t-elle à 1 400 € par oreille ?", o:["Un enfant, ou un patient atteint d'un handicap visuel","Un patient de plus de 60 ans","Un assuré du régime local","Un patient en affection de longue durée"], e:"Enfant de 20 ans et moins, ou patient atteint d'un handicap visuel (cécité)."},
    {q:"En audiologie, à partir de quel âge un patient est-il considéré comme adulte ?", o:["Plus de 20 ans","18 ans","16 ans","25 ans"], e:"Adulte : plus de 20 ans ; enfant : 20 ans et moins. Cette définition ne vaut que pour les audioprothèses."},
    {q:"Quel forfait par oreille le niveau 3 prévoit-il pour une aide auditive d'adulte hors 100 % Santé ?", o:["750 €, part du régime obligatoire incluse","750 €, en plus du régime obligatoire","500 €, part du régime obligatoire incluse","1 000 €, part du régime obligatoire incluse"], e:"Aide auditive adulte : 400 €, 500 €, 750 €, 1 000 €, part du régime obligatoire incluse."},
    {q:"Quel forfait par oreille le niveau 1 prévoit-il pour une aide auditive d'enfant hors 100 % Santé ?", o:["1 400 €","400 €","1 600 €","1 700 €"], e:"Enfant ou handicap visuel : 1 400 €, 1 600 €, 1 700 €, 1 700 €."},
    {q:"Comment sont remboursés les piles et accessoires d'une aide auditive au niveau 4 ?", o:["300 % de la base","Frais réels","100 % de la base","Forfait de 100 € par an"], e:"Piles et accessoires : 100 %, 130 %, 150 %, 300 % de la base."},
    {q:"Une aide auditive d'adulte coûte 1 565 €. Au niveau 4, la garantie est de 1 000 € par oreille, part du régime obligatoire incluse. Quel est le reste à charge ?", o:["565 €","325 €","805 €","1 325 €"], e:"Le forfait de 1 000 € inclut les 240 € du régime obligatoire : 1 565 − 1 000 = 565 €.", calc:true},
    {q:"Une aide auditive d'adulte coûte 1 565 €. Au niveau 2, la garantie est de 500 € par oreille, part du régime obligatoire incluse. Combien la complémentaire verse-t-elle ?", o:["260 €","500 €","740 €","240 €"], e:"500 € au total, dont 240 € du régime obligatoire : la complémentaire verse 260 €.", calc:true}
  ]
};

CONTENU.c6 = {
  essentiel: [
    "Soins courants (consultations, soins conservateurs, radios, extractions) : 100 % de la base à tous les niveaux, sans dépassement.",
    "Prothèses : 3 paniers (100 % Santé, tarifs maîtrisés, tarifs libres) selon la dent et le matériau.",
    "Hors 100 % Santé : 100 / 200 / 250 / 350 % de la base, avec un plafond annuel de 400 / 600 / 900 €, supprimé après 2 ans (bonus fidélité).",
    "Orthodontie avant 16 ans : 100 / 200 / 300 / 400 % de 193,50 € par semestre. Après 18 ans : forfait de 300 ou 600 € par an (niveaux 3 et 4).",
    "Implant : forfait de 100 / 300 / 600 €, 2 implants par période de 2 ans. Le régime obligatoire ne rembourse que la prothèse."
  ],
  sections: [
    {t:"Les professionnels et les postes", h:`
      <table><tr><th>Professionnel</th><th>Rôle</th></tr>
      <tr><td>Chirurgien-dentiste</td><td>Soigne dents, bouche, gencives et mâchoire</td></tr>
      <tr><td>Orthodontiste</td><td>Corrige la position des dents</td></tr>
      <tr><td>Stomatologue</td><td>Médecin de la bouche, du visage, des dents et des glandes salivaires</td></tr></table>
      <p>Le module dentaire comprend : soins courants, inlay / onlay, orthodontie, prothèses, implants, prévention et parodontie.</p>
      <p>Depuis le 15/10/2023, le régime obligatoire rembourse les soins et prothèses dentaires à <b>60 %</b> (contre 70 % avant).</p>`},
    {t:"Soins et inlay / onlay", h:`
      <ul><li><b>Inlay</b> : reconstruction dans la dent. <b>Onlay</b> : reconstruction au-dessus de la dent.</li></ul>
      <table><tr><th></th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Consultations, soins conservateurs, radios, extractions</td><td>100 % BR</td><td>100 % BR</td><td>100 % BR</td><td>100 % BR</td></tr>
      <tr><td>Inlay / onlay</td><td>100 % BR</td><td>100 % BR + 35 €</td><td>100 % BR + 70 €</td><td>100 % BR + 100 €</td></tr></table>
      <p class="note">Les tarifs des soins courants sont réglementés : pas de dépassement, d'où 100 % à tous les niveaux.</p>`},
    {t:"Orthodontie", h:`
      <p><b>Avant 16 ans</b> au début du traitement : prise en charge par le régime obligatoire après accord préalable de la caisse, limitée à 6 semestres. Tarif de convention : 193,50 € par semestre.</p>
      <table><tr><th>Par semestre</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Orthodontie prise en charge par le régime obligatoire (part RO incluse)</td><td>100 % soit 193,50 €</td><td>200 % soit 387 €</td><td>300 % soit 580,50 €</td><td>400 % soit 774 €</td></tr>
      <tr><td>Non prise en charge par le régime obligatoire, plus de 18 ans (forfait annuel)</td><td>–</td><td>–</td><td>300 €</td><td>600 €</td></tr></table>
      <p>Sauf rare exception, une orthodontie demandée après le 16e anniversaire est refusée par le régime obligatoire.</p>`},
    {t:"Prothèses : les 3 paniers", h:`
      <table><tr><th>Panier</th><th>Principe</th></tr>
      <tr><td>100 % Santé</td><td>Couronnes, bridges, prothèses amovibles intégralement remboursés</td></tr>
      <tr><td>Tarifs maîtrisés</td><td>Prix plafonnés</td></tr>
      <tr><td>Tarifs libres</td><td>Libre choix des matériaux et techniques, sans plafond de prix</td></tr></table>
      <p>Le panier dépend de la place de la dent et du matériau de la couronne :</p>
      <ul><li><b>Groupe 1</b> : incisives, canines, premières prémolaires (dents 11 à 14 et 21 à 24).</li>
      <li><b>Groupe 2</b> : deuxièmes prémolaires (15 et 25).</li>
      <li><b>Groupe 3</b> : molaires (16 à 18 et 26 à 28).</li></ul>
      <table><tr><th>Couronne</th><th>Groupe 1</th><th>Groupe 2</th><th>Groupe 3</th></tr>
      <tr><td>Métal</td><td>100 % Santé</td><td>100 % Santé</td><td>100 % Santé</td></tr>
      <tr><td>Céramique en zircone</td><td>100 % Santé</td><td>100 % Santé</td><td>100 % Santé</td></tr>
      <tr><td>Céramique sans zircone</td><td>100 % Santé</td><td>Maîtrisés</td><td>Maîtrisés</td></tr>
      <tr><td>Céramo-métallique</td><td>100 % Santé</td><td>Maîtrisés</td><td>Libres</td></tr>
      <tr><td>Céramo-céramique</td><td>Libres</td><td>Libres</td><td>Libres</td></tr>
      <tr><td>Sur implant</td><td>Libres</td><td>Libres</td><td>Libres</td></tr></table>`},
    {t:"Prothèses : le tableau des garanties", h:`
      <p>Base d'une couronne : 120 €, remboursée à 60 % par le régime obligatoire.</p>
      <table><tr><th></th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Soins et prothèses 100 % Santé</td><td colspan="4">Frais réels dans la limite des honoraires limites de facturation (HLF)</td></tr>
      <tr><td>Actes prothétiques hors 100 % Santé (couronne, bridge, appareil amovible, inlay-core)</td><td>100 % BR</td><td>200 % BR</td><td>250 % BR</td><td>350 % BR</td></tr>
      <tr><td>Plafond annuel de tous les remboursements de prothèses</td><td>–</td><td>400 €</td><td>600 €</td><td>900 €</td></tr></table>
      <p>Une fois le plafond atteint, le remboursement est limité aux HLF pour le panier 100 % Santé et à 100 % de la base pour les paniers maîtrisé et libre.</p>
      <p class="note"><b>Bonus fidélité</b> : après deux ans, la limite annuelle est supprimée.</p>`},
    {t:"Implants, prévention et parodontie", h:`
      <p>L'<b>implant</b> est un petit cylindre de métal inséré dans l'os de la mâchoire pour remplacer la racine d'une dent. Le régime obligatoire ne rembourse ni l'implant ni le pilier, seulement la prothèse posée dessus.</p>
      <table><tr><th></th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Implant (par implant, 2 implants par période de 2 ans)</td><td>–</td><td>100 €</td><td>300 €</td><td>600 €</td></tr>
      <tr><td>Accès au réseau Sévéane des implantologues</td><td>Inclus</td><td>Inclus</td><td>Inclus</td><td>Inclus</td></tr>
      <tr><td>Bilan annuel de prévention dentaire non remboursé</td><td>25 €</td><td>25 €</td><td>25 €</td><td>25 €</td></tr>
      <tr><td>Traitement parodontal sous anesthésie locale (par an)</td><td>–</td><td>30 €</td><td>60 €</td><td>200 €</td></tr></table>
      <p class="note">Pour l'inlay / onlay, l'orthodontie adulte, l'implant et la parodontie, l'assuré doit présenter le <b>devis préalable</b> de son chirurgien-dentiste et la note d'honoraires.</p>`},
    {t:"Exemples du cours", h:`
      <table><tr><th>Reste à charge</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Couronne céramo-métallique sur molaire, 554 €</td><td>434 €</td><td>314 €</td><td>254 €</td><td>134 €</td></tr>
      <tr><td>Semestre d'orthodontie enfant, 900 €</td><td>706,50 €</td><td>513 €</td><td>319,50 €</td><td>126 €</td></tr>
      <tr><td>Pose d'un implant, 1 500 €</td><td>1 500 €</td><td>1 400 €</td><td>1 200 €</td><td>900 €</td></tr></table>
      <p class="verif">À vérifier : pour l'orthodontie au niveau 1, le support affiche 760,50 € ; le calcul donne 706,50 €.</p>`}
  ],
  chiffres: [
    ["Taux du régime obligatoire en dentaire depuis le 15/10/2023","60 %"],
    ["Soins dentaires courants, tous niveaux","100 % de la base"],
    ["Inlay / onlay, niveaux 2 à 4","100 % BR + 35 € / + 70 € / + 100 €"],
    ["Base d'un semestre d'orthodontie (avant 16 ans)","193,50 €, 6 semestres maximum"],
    ["Orthodontie avant 16 ans, niveaux 1 à 4","100 / 200 / 300 / 400 % de la base"],
    ["Orthodontie après 18 ans, niveaux 3 et 4","300 € / 600 € par an"],
    ["Base d'une couronne","120 € à 60 %"],
    ["Prothèses hors 100 % Santé, niveaux 1 à 4","100 / 200 / 250 / 350 % de la base"],
    ["Plafond annuel prothèses, niveaux 2 à 4","400 € / 600 € / 900 €"],
    ["Bonus fidélité dentaire","Plafond supprimé après 2 ans"],
    ["Implant, niveaux 2 à 4","100 € / 300 € / 600 €, 2 implants par 2 ans"],
    ["Bilan de prévention dentaire","25 € par an, tous niveaux"],
    ["Traitement parodontal, niveaux 2 à 4","30 € / 60 € / 200 € par an"]
  ],
  qcm: [
    {q:"Comment sont remboursés les soins dentaires courants (consultation, détartrage, carie, dévitalisation) selon le niveau ?", o:["100 % de la base à tous les niveaux","100 %, 200 %, 250 %, 350 % de la base","Par un forfait annuel","Ils ne sont pas couverts au niveau 1"], e:"Les tarifs sont réglementés et sans dépassement : 100 % de la base quel que soit le niveau."},
    {q:"Quelle est la différence entre un inlay et un onlay ?", o:["L'inlay est une reconstruction dans la dent, l'onlay au-dessus de la dent","L'inlay remplace la racine, l'onlay la couronne","L'inlay est en métal, l'onlay en céramique","Ce sont deux noms du même soin"], e:"Inlay : reconstruction dans la dent. Onlay : reconstruction au-dessus de la dent."},
    {q:"Que prévoit le niveau 3 pour un inlay ou un onlay ?", o:["100 % de la base + 70 €","100 % de la base + 35 €","250 % de la base","Un forfait de 300 €"], e:"Inlay / onlay : 100 % BR, puis + 35 €, + 70 €, + 100 €."},
    {q:"Avant quel âge un traitement d'orthodontie doit-il commencer pour être pris en charge par le régime obligatoire ?", o:["16 ans","12 ans","18 ans","20 ans"], e:"Le traitement doit commencer avant le 16e anniversaire, avec accord préalable de la caisse, pour 6 semestres au maximum."},
    {q:"Combien la garantie verse-t-elle au total par semestre d'orthodontie au niveau 4, part du régime obligatoire incluse ?", o:["774 €","580,50 €","600 €","387 €"], e:"400 % de 193,50 € = 774 €."},
    {q:"Que prévoit la garantie pour l'orthodontie d'un adulte de plus de 18 ans, non prise en charge par le régime obligatoire ?", o:["Un forfait annuel de 300 € au niveau 3 et 600 € au niveau 4","400 % de la base au niveau 4","Rien, quel que soit le niveau","Un forfait de 100 € dès le niveau 2"], e:"Orthodontie adulte : rien aux niveaux 1 et 2, puis 300 € et 600 € par an."},
    {q:"Quels sont les trois paniers de soins pour les prothèses dentaires ?", o:["100 % Santé, tarifs maîtrisés, tarifs libres","Essentiel, confort, premium","Secteur 1, secteur 2, hors convention","Soins, prothèses, implants"], e:"100 % Santé (intégralement remboursé), tarifs maîtrisés (prix plafonnés), tarifs libres."},
    {q:"Une couronne céramo-métallique sur une molaire relève de quel panier ?", o:["Tarifs libres","100 % Santé","Tarifs maîtrisés","Elle n'est pas remboursée"], e:"Les molaires sont en groupe 3 : le céramo-métallique y est en tarifs libres. Sur une incisive (groupe 1), il serait en 100 % Santé."},
    {q:"Une couronne céramo-métallique sur une incisive relève de quel panier ?", o:["100 % Santé","Tarifs maîtrisés","Tarifs libres","Elle n'est pas remboursée"], e:"Incisives, canines et premières prémolaires (groupe 1) : métal, céramique et céramo-métallique sont en 100 % Santé."},
    {q:"Quel matériau de couronne relève du panier 100 % Santé quelle que soit la dent ?", o:["Le métal","La céramo-céramique","La céramique sans zircone","Le céramo-métallique"], e:"Le métal et la céramique en zircone sont en 100 % Santé sur tous les groupes de dents. Le céramo-céramique est toujours en tarifs libres."},
    {q:"Quel pourcentage de la base le niveau 3 prévoit-il pour une prothèse dentaire hors 100 % Santé ?", o:["250 %","300 %","200 %","350 %"], e:"Prothèses hors 100 % Santé : 100 %, 200 %, 250 %, 350 % de la base."},
    {q:"Quel est le plafond annuel des remboursements de prothèses dentaires au niveau 4 ?", o:["900 €","600 €","400 €","Aucun plafond"], e:"400 €, 600 €, 900 € par an et par bénéficiaire, aux niveaux 2, 3 et 4."},
    {q:"Que prévoit le bonus fidélité en dentaire ?", o:["La suppression du plafond annuel des prothèses après deux ans","Un forfait de 100 € après un an","Le passage automatique au niveau supérieur","Un bilan de prévention gratuit"], e:"Après deux ans, la limite annuelle des remboursements de prothèses est supprimée."},
    {q:"Lors de la pose d'un implant dentaire, que rembourse le régime obligatoire ?", o:["Seulement la prothèse posée sur l'implant","L'implant, le pilier et la prothèse","L'implant et le pilier","Rien du tout"], e:"Implant et pilier ne sont pas pris en charge par le régime obligatoire ; seule la prothèse l'est."},
    {q:"Quel forfait le niveau 3 prévoit-il pour un implant, et avec quelle limite ?", o:["300 € par implant, 2 implants par période de 2 ans","300 € par an, sans limite d'implants","600 € par implant, 1 implant par an","100 € par implant, sans limite"], e:"Implant : 100 €, 300 €, 600 €, dans la limite de 2 implants par période de 2 ans."},
    {q:"Quel montant la garantie prévoit-elle pour un bilan annuel de prévention dentaire non remboursé par le régime obligatoire ?", o:["25 € par an, à tous les niveaux","50 € par an à partir du niveau 2","100 % de la base","Rien"], e:"Bilan de prévention dentaire : 25 € par an et par bénéficiaire, dès le niveau 1."},
    {q:"Quel forfait annuel le niveau 4 prévoit-il pour un traitement parodontal sous anesthésie locale ?", o:["200 €","60 €","100 €","30 €"], e:"Traitement parodontal : rien au niveau 1, puis 30 €, 60 €, 200 €."},
    {q:"Que doit fournir l'assuré pour être remboursé d'un implant ou d'un inlay / onlay ?", o:["Le devis préalable du chirurgien-dentiste et la note d'honoraires","Une ordonnance de son médecin traitant","L'accord préalable de la caisse primaire","Rien de particulier"], e:"Le devis préalable et la note d'honoraires sont obligatoires pour ces garanties."},
    {q:"Une couronne hors 100 % Santé coûte 554 € (base 120 €, remboursée à 60 % par le régime obligatoire). Au niveau 4, la garantie est de 350 % de la base. Quel est le reste à charge ?", o:["134 €","254 €","182 €","0 €"], e:"Total remboursé : 350 % × 120 = 420 €, dont 72 € du régime obligatoire. Reste : 554 − 420 = 134 €.", calc:true},
    {q:"Un implant coûte 1 500 €. L'assuré est au niveau 4 (forfait de 600 €). Quel est son reste à charge ?", o:["900 €","1 200 €","828 €","600 €"], e:"L'implant n'est pas remboursé par le régime obligatoire : 1 500 − 600 = 900 €.", calc:true},
    {q:"Un semestre d'orthodontie d'un enfant de 12 ans coûte 900 €. Au niveau 2, la garantie est de 200 % de la base de 193,50 €. Quel est le reste à charge ?", o:["513 €","706,50 €","319,50 €","126 €"], e:"Total remboursé : 200 % × 193,50 = 387 €. Reste : 900 − 387 = 513 €.", calc:true}
  ]
};

CONTENU.c7 = {
  essentiel: [
    "Prise en charge dès le 1er jour d'hospitalisation, dans un établissement public ou une clinique privée conventionnée.",
    "Honoraires : 100 / 170 / 220 / 400 % chez un médecin DPTAM, 100 / 150 / 200 / 200 % chez un non-DPTAM.",
    "Frais de séjour : 100 % de la base à tous les niveaux. Le régime obligatoire en paie déjà 80 % (100 % en régime local).",
    "Forfait journalier hospitalier (23 € par jour) : frais réels à tous les niveaux.",
    "En psychiatrie, certaines prises en charge sont limitées à 30 jours par an et par bénéficiaire."
  ],
  sections: [
    {t:"Les frais d'une hospitalisation", h:`
      <p>L'hospitalisation est un séjour dans un établissement de santé (hôpital public ou clinique privée conventionnée) pour traiter une maladie, un accident ou une maternité.</p>
      <table><tr><th>Établissement public</th><th>Établissement privé</th></tr>
      <tr><td>Les frais de séjour englobent honoraires, hébergement, médicaments, examens, soins, bloc opératoire, radiologie…</td><td>Les frais de séjour d'un côté, les honoraires des praticiens (médecins, chirurgiens, anesthésistes) de l'autre</td></tr></table>
      <p><b>Frais de séjour</b> : soins infirmiers et surveillance, bloc opératoire et salle de réveil, anesthésie, examens et imagerie pendant le séjour, médicaments et matériel, rééducation, réanimation, salle d'accouchement…</p>`},
    {t:"Ce que paie le régime obligatoire", h:`
      <p>Il rembourse généralement <b>80 %</b> de la base des frais de séjour. Il monte à <b>100 %</b> notamment :</p>
      <ul><li>pour un acte d'un tarif égal ou supérieur à 120 € (une participation forfaitaire de 24 € reste alors due) ;</li>
      <li>au-delà de 30 jours consécutifs d'hospitalisation (à partir du 31e jour) ;</li>
      <li>pour la maternité (4 derniers mois de grossesse, accouchement, 12 jours après) et un nouveau-né hospitalisé dans ses 30 premiers jours ;</li>
      <li>pour un accident du travail, une maladie professionnelle ou une affection de longue durée ;</li>
      <li>pour les assurés du régime local d'Alsace-Moselle.</li></ul>`},
    {t:"Le forfait journalier hospitalier", h:`
      <p>Contribution aux frais d'hébergement et d'entretien : chambre, repas, linge, ménage. Il est distinct des soins médicaux.</p>
      <ul><li>Montant : <b>23 € par jour</b>, du jour d'entrée au jour de sortie inclus, quelle que soit l'heure de sortie.</li>
      <li>Non remboursé par le régime obligatoire, sauf régime local. La complémentaire le prend en charge aux <b>frais réels</b>.</li></ul>
      <p>Exonérations : maternité (4 derniers mois, accouchement, 12 jours après), nouveau-né dans ses 30 premiers jours, accident du travail ou maladie professionnelle, hospitalisation à domicile, Complémentaire santé solidaire ou aide médicale de l'État, régime local, pension militaire.</p>`},
    {t:"Le tableau des garanties", h:`
      <table><tr><th></th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Honoraires, médecin DPTAM</td><td>100 % BR</td><td>170 % BR</td><td>220 % BR</td><td>400 % BR</td></tr>
      <tr><td>Honoraires, médecin non-DPTAM</td><td>100 % BR</td><td>150 % BR</td><td>200 % BR</td><td>200 % BR</td></tr>
      <tr><td>Frais de séjour</td><td>100 % BR</td><td>100 % BR</td><td>100 % BR</td><td>100 % BR</td></tr>
      <tr><td>Forfait journalier hospitalier</td><td>Frais réels</td><td>Frais réels</td><td>Frais réels</td><td>Frais réels</td></tr></table>
      <p>En hospitalisation psychiatrique et neuropsychiatrique, la prise en charge est limitée à <b>30 jours par an</b> et par bénéficiaire, sauf pour le forfait journalier, les honoraires et les frais de séjour (illimités). Maison de repos et de convalescence : seulement après une hospitalisation et sur prescription ; pas de prise en charge en maison d'accueil spécialisée.</p>`},
    {t:"Exemples du cours (chirurgien OPTAM)", h:`
      <table><tr><th>Reste à charge</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Hernie discale, 1 200 € (base 285,10 €)</td><td>914,90 €</td><td>715,33 €</td><td>572,78 €</td><td>59,60 €</td></tr>
      <tr><td>Cataracte, 700 € (base 271,70 €)</td><td>428,30 €</td><td>238,11 €</td><td>102,26 €</td><td>0 €</td></tr></table>
      <p class="note">Ici le régime obligatoire rembourse 100 % de la base moins 24 € de participation, que la complémentaire reprend.</p>`}
  ],
  chiffres: [
    ["Début de la prise en charge","Dès le 1er jour"],
    ["Honoraires DPTAM, niveaux 1 à 4","100 / 170 / 220 / 400 %"],
    ["Honoraires non-DPTAM, niveaux 1 à 4","100 / 150 / 200 / 200 %"],
    ["Frais de séjour","100 % de la base, tous niveaux"],
    ["Forfait journalier hospitalier","23 € par jour, frais réels tous niveaux"],
    ["Taux du régime obligatoire sur les frais de séjour","80 % (100 % régime local)"],
    ["Participation sur un acte de 120 € ou plus","24 €"],
    ["Limite en psychiatrie (hors forfait, honoraires, séjour)","30 jours par an"]
  ],
  qcm: [
    {q:"À partir de quand la garantie hospitalisation intervient-elle ?", o:["Dès le 1er jour","Après 3 jours d'hospitalisation","Après 24 heures","Après un délai de carence de 3 mois"], e:"La prise en charge commence dès le 1er jour, sans délai de carence."},
    {q:"En hospitalisation, quel pourcentage de la base le niveau 3 prévoit-il pour les honoraires d'un chirurgien DPTAM ?", o:["220 %","170 %","200 %","400 %"], e:"Honoraires DPTAM : 100 %, 170 %, 220 %, 400 %."},
    {q:"En hospitalisation, quel pourcentage de la base le niveau 4 prévoit-il pour les honoraires d'un chirurgien non-DPTAM ?", o:["200 %","400 %","300 %","220 %"], e:"Honoraires non-DPTAM : 100 %, 150 %, 200 %, 200 %. Le niveau 4 ne fait pas mieux que le niveau 3 chez un non-DPTAM."},
    {q:"Comment la complémentaire prend-elle en charge les frais de séjour à l'hôpital ?", o:["100 % de la base, à tous les niveaux","170 % de la base au niveau 2","Aux frais réels","Ils ne sont pas couverts au niveau 1"], e:"Frais de séjour : 100 % de la base à tous les niveaux, ce qui complète les 80 % du régime obligatoire."},
    {q:"Quel est le montant du forfait journalier hospitalier, et comment la complémentaire le rembourse-t-elle ?", o:["23 € par jour, remboursé aux frais réels à tous les niveaux","23 € par jour, remboursé à partir du niveau 2","20 € par jour, remboursé à 100 % de la base","24 € par séjour, non remboursé"], e:"Le forfait journalier de 23 € est pris en charge aux frais réels dès le niveau 1."},
    {q:"Comment le forfait journalier hospitalier est-il compté ?", o:["Par jour, du jour d'entrée au jour de sortie inclus","Par nuit passée à l'hôpital","Par séjour, quelle que soit la durée","Par jour, hors jour de sortie"], e:"Il est facturé du jour d'entrée au jour de sortie inclus, quelle que soit l'heure de sortie."},
    {q:"Dans lequel de ces cas l'assuré n'a-t-il pas à payer le forfait journalier hospitalier ?", o:["Une hospitalisation suite à un accident du travail","Une opération de l'appendicite","Une hospitalisation de plus de 3 jours","Un séjour en clinique privée"], e:"Exonérations : accident du travail ou maladie professionnelle, maternité, nouveau-né de moins de 30 jours, hospitalisation à domicile, régime local, entre autres."},
    {q:"Quel pourcentage des frais de séjour le régime obligatoire rembourse-t-il dans le cas général, en régime général ?", o:["80 %","70 %","100 %","60 %"], e:"80 % en règle générale ; 100 % dans certains cas (acte lourd, maternité, ALD…) et en régime local."},
    {q:"À partir de quel jour d'hospitalisation consécutive le régime obligatoire prend-il en charge les frais à 100 % ?", o:["Le 31e jour","Le 8e jour","Le 15e jour","Le 61e jour"], e:"Au-delà de 30 jours consécutifs, la prise en charge à 100 % débute le 31e jour."},
    {q:"Quelle limite s'applique en hospitalisation psychiatrique ?", o:["30 jours par an et par bénéficiaire, sauf forfait journalier, honoraires et frais de séjour","Aucune limite","60 jours sur toute la durée du contrat","15 jours par séjour"], e:"Limite de 30 jours par an, sauf pour le forfait journalier, les honoraires et les frais de séjour, pris en charge sans limite."},
    {q:"À quelle condition un séjour en maison de repos et de convalescence est-il pris en charge ?", o:["Après une hospitalisation et sur prescription médicale","Sur simple demande de l'assuré","Uniquement au niveau 4","Jamais"], e:"Seulement à la suite d'une hospitalisation et sur prescription. Les maisons d'accueil spécialisées sont exclues."},
    {q:"Honoraires de chirurgie de 1 200 €, base 285,10 €, régime obligatoire 261,10 €. Au niveau 4, la garantie est de 400 % de la base. Quel est le reste à charge ?", o:["59,60 €","0 €","572,78 €","83,60 €"], e:"Total remboursé : 400 % × 285,10 = 1 140,40 €. Reste : 1 200 − 1 140,40 = 59,60 €.", calc:true},
    {q:"Un assuré du régime général reste 5 jours à l'hôpital. Combien la complémentaire lui rembourse-t-elle au titre du forfait journalier hospitalier ?", o:["115 €","92 €","0 €","100 €"], e:"5 jours × 23 € = 115 €, pris en charge aux frais réels à tous les niveaux.", calc:true}
  ]
};

CONTENU.c8 = {
  essentiel: [
    "L'hospitalisation confort couvre ce que le régime obligatoire ne rembourse jamais : chambre particulière, TV et wifi, accompagnant.",
    "Chambre particulière avec nuitée : 35 / 65 / 90 € par jour (niveaux 2 à 4). Rien au niveau 1.",
    "Chambre particulière en ambulatoire : 20 / 35 / 50 € par jour.",
    "Lit et repas d'accompagnant : 20 / 25 / 50 € par jour, quel que soit l'accompagnant et l'âge de l'assuré.",
    "Cagnotte santé : 400 € de confort hospitalier supplémentaire sous conditions."
  ],
  sections: [
    {t:"Le tableau des garanties", h:`
      <table><tr><th>Par jour</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Chambre particulière avec nuitée : forfait</td><td>–</td><td>35 €</td><td>65 €</td><td>90 €</td></tr>
      <tr><td>Chambre particulière avec nuitée : TV, wifi, téléphone, journaux</td><td>–</td><td>–</td><td>5 €</td><td>10 €</td></tr>
      <tr><td>Chambre particulière en ambulatoire : forfait</td><td>–</td><td>20 €</td><td>35 €</td><td>50 €</td></tr>
      <tr><td>Chambre double ou multiple : TV, wifi, téléphone, journaux</td><td>–</td><td>–</td><td>5 €</td><td>10 €</td></tr>
      <tr><td>Lit et repas d'accompagnant</td><td>–</td><td>20 €</td><td>25 €</td><td>50 €</td></tr></table>
      <p class="note">Les frais de TV, wifi, téléphone et journaux sont remboursés sur justificatifs. L'ambulatoire correspond à une chirurgie sans nuit à l'hôpital. La limite de 30 jours par an en psychiatrie s'applique aussi.</p>`},
    {t:"Les règles à connaître", h:`
      <ul><li>La <b>chambre particulière</b> est une prestation de confort qui permet d'être hébergé seul. Elle ne peut pas être imposée au patient au motif qu'il ne reste que des chambres individuelles.</li>
      <li>Le <b>lit d'accompagnant</b> est pris en charge quel que soit l'accompagnant (membre de la famille ou non) et quel que soit l'âge de l'assuré.</li>
      <li>Aucune de ces garanties n'est remboursée par le régime obligatoire.</li></ul>`},
    {t:"La cagnotte santé", h:`
      <p>Une enveloppe de <b>400 €</b> pour le confort hospitalier, en plus des garanties. Trois conditions :</p>
      <ul><li>3 ans d'ancienneté sur le contrat santé ;</li>
      <li>être multi-équipé : la santé plus 2 autres contrats ;</li>
      <li>une hospitalisation de 6 nuits / 7 jours.</li></ul>
      <p>La cagnotte se reconstitue 3 ans après sa première utilisation.</p>`},
    {t:"Exemple : 2 nuits en chambre particulière, 150 €", h:`
      <table><tr><th></th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Remboursé</td><td>0 €</td><td>70 €</td><td>130 €</td><td>150 €</td></tr>
      <tr><td>Reste à charge</td><td>150 €</td><td>80 €</td><td>20 €</td><td>0 €</td></tr></table>
      <p class="note">En découverte : demander si la chambre particulière est importante pour le client.</p>`}
  ],
  chiffres: [
    ["Chambre particulière avec nuitée, niveaux 2 à 4","35 / 65 / 90 € par jour"],
    ["Chambre particulière en ambulatoire, niveaux 2 à 4","20 / 35 / 50 € par jour"],
    ["TV, wifi, téléphone, journaux, niveaux 3 et 4","5 / 10 € par jour"],
    ["Lit et repas d'accompagnant, niveaux 2 à 4","20 / 25 / 50 € par jour"],
    ["Cagnotte santé","400 € de confort hospitalier"],
    ["Conditions de la cagnotte","3 ans d'ancienneté, santé + 2 contrats, 6 nuits / 7 jours"],
    ["Reconstitution de la cagnotte","3 ans après la première utilisation"]
  ],
  qcm: [
    {q:"Quel forfait journalier le niveau 3 prévoit-il pour une chambre particulière avec nuitée ?", o:["65 €","35 €","90 €","50 €"], e:"Chambre particulière avec nuitée : rien au niveau 1, puis 35 €, 65 €, 90 € par jour."},
    {q:"Que prévoit le niveau 1 pour une chambre particulière à l'hôpital ?", o:["Rien","20 € par jour","35 € par jour","Les frais réels"], e:"L'hospitalisation confort n'est pas couverte au niveau 1."},
    {q:"Quel forfait journalier le niveau 4 prévoit-il pour une chambre particulière en ambulatoire ?", o:["50 €","90 €","35 €","20 €"], e:"Chambre particulière en ambulatoire : 20 €, 35 €, 50 € par jour aux niveaux 2 à 4."},
    {q:"À partir de quel niveau les frais de TV, wifi, téléphone et journaux sont-ils pris en charge à l'hôpital ?", o:["Le niveau 3","Le niveau 1","Le niveau 2","Le niveau 4 uniquement"], e:"5 € par jour au niveau 3, 10 € au niveau 4, sur justificatifs."},
    {q:"Quel forfait journalier le niveau 2 prévoit-il pour le lit et les repas d'un accompagnant ?", o:["20 €","25 €","35 €","50 €"], e:"Lit et repas d'accompagnant : 20 €, 25 €, 50 € par jour."},
    {q:"Le lit d'accompagnant est-il pris en charge si l'accompagnant n'est pas de la famille de l'assuré ?", o:["Oui, quel que soit l'accompagnant et l'âge de l'assuré","Non, seulement pour un parent","Seulement si l'assuré a moins de 16 ans","Seulement pour le conjoint"], e:"La prise en charge vaut quelle que soit la qualité de l'accompagnant et quel que soit l'âge de l'assuré."},
    {q:"Un établissement peut-il imposer une chambre particulière à un patient parce qu'il ne reste que des chambres individuelles ?", o:["Non","Oui, mais elle est alors gratuite","Oui, dans tous les cas","Oui, si le patient est au niveau 4"], e:"La chambre particulière ne peut pas être imposée au patient pour ce motif."},
    {q:"Quel est le montant de la cagnotte santé destinée au confort hospitalier ?", o:["400 €","200 €","460 €","1 000 €"], e:"La cagnotte santé est de 400 €."},
    {q:"Laquelle de ces conditions est exigée pour bénéficier de la cagnotte santé ?", o:["Être multi-équipé : la santé plus 2 autres contrats","Avoir plus de 60 ans","Être au niveau 4","Être hospitalisé en clinique privée"], e:"Conditions : 3 ans d'ancienneté santé, santé + 2 contrats, et une hospitalisation de 6 nuits / 7 jours."},
    {q:"Deux nuits en chambre particulière coûtent 150 € au total. L'assuré est au niveau 2 (35 € par jour). Quel est son reste à charge ?", o:["80 €","115 €","70 €","20 €"], e:"2 × 35 = 70 € remboursés. Reste : 150 − 70 = 80 €.", calc:true},
    {q:"Trois nuits en chambre particulière coûtent 80 € la nuit. L'assuré est au niveau 4 (90 € par jour). Quel est son reste à charge ?", o:["0 €","30 €","10 €","240 €"], e:"Le forfait de 90 € dépasse le prix de 80 € : la prise en charge s'arrête aux frais réels. Rien ne reste.", calc:true}
  ]
};

CONTENU.c9 = {
  essentiel: [
    "Le client reste libre de choisir son professionnel, mais il est mieux pris en charge chez un partenaire Sévéane.",
    "Sévéane : environ 15 000 professionnels en optique, audiologie et implantologie, avec des tarifs négociés et le tiers payant systématique en optique et audio.",
    "Opticiens Sévéane : verres de marque intégralement pris en charge dès le niveau 2 (sélection), 20 % de remise sur les montures, 10 % sur lentilles et accessoires, garantie casse sans franchise.",
    "Audioprothésistes Sévéane : prix négociés, adaptation, réglages et entretien gratuits pendant toute la vie de l'appareil, 5 % sur accessoires et chargeurs.",
    "Le client peut envoyer son devis pour connaître son reste à charge exact avant d'acheter."
  ],
  sections: [
    {t:"Le principe du réseau", h:`
      <ul><li>Libre choix du professionnel, partenaire ou non. Mais une <b>meilleure prise en charge chez un partenaire</b>.</li>
      <li>Environ <b>15 000 professionnels</b> en optique, implantologie et audiologie.</li>
      <li>Des <b>tarifs négociés</b> sur les équipements et les actes.</li>
      <li><b>Tiers payant systématique</b> en optique et audiologie : pas d'argent à avancer.</li></ul>
      <p>Pour trouver un partenaire : le service santé par téléphone, l'espace santé en ligne ou l'appli mobile.</p>
      <p class="note">Les notes de formation citent aussi environ 5 080 opticiens, 4 600 audioprothésistes, 5 030 chirurgiens-dentistes, 318 implantologues et 880 ostéopathes ou chiropracteurs partenaires.</p>`},
    {t:"Chez un opticien Sévéane", h:`
      <ul><li><b>Des verres de marque et de qualité</b>, traités antirayures, antireflet et antisalissures : prise en charge intégrale, part du régime obligatoire incluse, dès le niveau 2, parmi une sélection.</li>
      <li><b>Tarifs négociés</b> sur tous les verres et traitements (lumière bleue, photochromique…).</li>
      <li><b>20 % de remise sur les montures</b>, en plus du remboursement de la complémentaire.</li>
      <li><b>10 % de remise</b> sur les lentilles, produits d'entretien, accessoires et solaires sans correction.</li>
      <li><b>Garantie casse sans franchise.</b></li>
      <li>Garantie « satisfait ou échangé » de 6 mois sur les verres en cas d'inadaptation, garantie traitement de 3 ans.</li></ul>
      <p class="verif">À vérifier : le diaporama cite 50 % de remise sur les verres du 2e équipement, les notes « jusqu'à 40 % sur certains verres et traitements ».</p>
      <p>Hors sélection, chez un opticien Sévéane, le remboursement se calcule sur la base d'un verre de la sélection. Les verres sont proposés par de grands verriers partenaires.</p>`},
    {t:"Chez un audioprothésiste Sévéane", h:`
      <ul><li>Conseil sur les appareils et services adaptés à chacun.</li>
      <li>Une large sélection d'appareils (intra, contour…) à <b>prix négociés</b>, avec les dernières nouveautés.</li>
      <li><b>Adaptation, réglages et entretien gratuits</b> pendant toute la durée de vie de l'appareil, et contrôles réguliers du suivi auditif.</li>
      <li>Garantie casse et adaptation, <b>5 % de remise</b> sur les accessoires et chargeurs.</li>
      <li>Tiers payant systématique.</li></ul>
      <p class="note">Les notes de formation évoquent des réductions de 20 à 40 % sur certains appareils.</p>`},
    {t:"Dentaire, implantologie et ostéopathie", h:`
      <ul><li><b>Chirurgiens-dentistes</b> (environ 5 030) : un meilleur remboursement sur certains actes et un reste à charge inférieur de 15 % en moyenne sur des actes du panier libre.</li>
      <li><b>Implantologues</b> (318) : accès inclus à tous les niveaux de la garantie dentaire.</li>
      <li><b>Ostéopathes et chiropracteurs</b> (880) : sélectionnés sur la qualité de leurs pratiques.</li></ul>
      <p class="note">Tous les partenaires Sévéane sont sélectionnés sur la qualité de leurs pratiques.</p>`},
    {t:"Info devis", h:`
      <p>Le client peut envoyer son devis (optique, dentaire, audio). Un conseiller santé le recontacte et lui communique le montant exact de son reste à charge.</p>
      <p class="note">En découverte optique : demander qui est l'opticien habituel et s'il fait partie du réseau Sévéane.</p>`}
  ],
  chiffres: [
    ["Professionnels Sévéane (optique, audio, implantologie)","Environ 15 000"],
    ["Remise sur les montures chez un opticien Sévéane","20 %"],
    ["Remise sur lentilles et accessoires","10 %"],
    ["Verres de la sélection Sévéane","Pris en charge intégralement dès le niveau 2"],
    ["Garantie « satisfait ou échangé » sur les verres","6 mois"],
    ["Garantie traitement des verres","3 ans"],
    ["Remise sur accessoires et chargeurs auditifs","5 %"],
    ["Entretien de l'appareil auditif chez Sévéane","Gratuit pendant toute sa durée de vie"]
  ],
  qcm: [
    {q:"Un assuré est-il obligé d'aller chez un professionnel du réseau Sévéane pour être remboursé ?", o:["Non, il garde le libre choix, mais il est mieux pris en charge chez un partenaire","Oui, sinon il n'est pas remboursé","Oui, à partir du niveau 2","Non, et la prise en charge est identique partout"], e:"Libre choix du professionnel, avec une meilleure prise en charge chez un partenaire."},
    {q:"Dans quels domaines le réseau Sévéane regroupe-t-il environ 15 000 professionnels ?", o:["Optique, audiologie et implantologie","Médecine générale et spécialités","Hospitalisation et chirurgie","Pharmacie et biologie"], e:"Environ 15 000 professionnels en optique, implantologie et audiologie."},
    {q:"Quelle remise un opticien Sévéane accorde-t-il sur les montures ?", o:["20 %, en plus du remboursement de la complémentaire","10 %","50 %","20 %, à la place du remboursement"], e:"20 % sur les montures, en plus du remboursement de la complémentaire."},
    {q:"Quelle remise un opticien Sévéane accorde-t-il sur les lentilles et les accessoires ?", o:["10 %","20 %","5 %","30 %"], e:"10 % sur les lentilles, produits lentilles, accessoires et solaires sans correction."},
    {q:"À partir de quel niveau les verres de la sélection Sévéane sont-ils intégralement pris en charge ?", o:["Le niveau 2","Le niveau 1","Le niveau 3","Le niveau 4 uniquement"], e:"Dès le niveau 2, prise en charge intégrale des verres parmi une sélection, part du régime obligatoire incluse."},
    {q:"Quelle garantie casse un opticien Sévéane propose-t-il ?", o:["Une garantie casse sans franchise","Une garantie casse avec 50 € de franchise","Aucune garantie casse","Une garantie casse de 6 mois seulement"], e:"Les opticiens Sévéane offrent une garantie casse sans franchise."},
    {q:"Combien de temps dure la garantie « satisfait ou échangé » sur les verres chez un opticien Sévéane ?", o:["6 mois","1 mois","1 an","3 ans"], e:"6 mois en cas d'inadaptation ou d'intolérance ; la garantie traitement court sur 3 ans."},
    {q:"Comment se passe le paiement chez un opticien ou un audioprothésiste Sévéane ?", o:["Tiers payant systématique : pas d'argent à avancer sur la part prise en charge","L'assuré avance tout et est remboursé sous 30 jours","Paiement en trois fois sans frais","Le tiers payant n'est possible qu'au niveau 4"], e:"Le tiers payant est systématique en optique et audiologie."},
    {q:"Quels services gratuits un audioprothésiste Sévéane assure-t-il ?", o:["Adaptation, réglages et entretien pendant toute la vie de l'appareil","Le remplacement de l'appareil tous les 2 ans","Les piles à vie","Un second appareil offert"], e:"Adaptation, réglages, entretien et contrôles réguliers du suivi auditif, gratuits pendant toute la durée de vie de l'appareil."},
    {q:"Quelle remise un audioprothésiste Sévéane accorde-t-il sur les accessoires et chargeurs ?", o:["5 %","10 %","20 %","40 %"], e:"5 % sur les accessoires et les chargeurs."},
    {q:"Chez un opticien Sévéane, comment est remboursé un verre choisi hors de la sélection ?", o:["Sur la base d'un verre de la sélection","Il n'est pas remboursé","Aux frais réels","Selon le forfait des autres opticiens"], e:"Hors sélection, le remboursement est effectué sur la base d'un verre de la sélection."},
    {q:"Comment un client peut-il connaître son reste à charge exact avant d'acheter ses lunettes ?", o:["En envoyant son devis : un conseiller santé lui communique le montant","En appelant l'opticien après l'achat","Ce n'est pas possible","En consultant le tableau des garanties uniquement"], e:"Le service Info Devis permet d'obtenir le montant exact du reste à charge."},
    {q:"Quel avantage le réseau Sévéane apporte-t-il chez un chirurgien-dentiste partenaire ?", o:["Un reste à charge inférieur de 15 % en moyenne sur des actes du panier libre","Des soins gratuits","20 % de remise sur les couronnes","Un implant offert"], e:"Meilleur remboursement sur certains actes et reste à charge plus faible de 15 % en moyenne."},
    {q:"Sur quel critère les professionnels du réseau Sévéane sont-ils sélectionnés ?", o:["La qualité de leurs pratiques","Leur proximité avec l'agence","Leur tarif le plus bas","Leur ancienneté"], e:"Tous les partenaires sont sélectionnés sur la qualité de leurs pratiques."},
    {q:"Lequel de ces accès est inclus à tous les niveaux de la garantie dentaire ?", o:["Le réseau Sévéane des implantologues","Un implant gratuit par an","La parodontie sans limite","L'orthodontie adulte"], e:"L'accès au réseau Sévéane des implantologues est inclus à tous les niveaux."}
  ]
};

CONTENU.c10 = {
  essentiel: [
    "Avantages à la souscription : aucune limite d'âge ni questionnaire médical, garanties immédiates et viagères, gratuité dès le 3e enfant, 5 % de remise dès 2 assurés.",
    "Assistance 7 j/7 par le prestataire Mutuaide : aide à domicile après une hospitalisation de plus de 24 h ou une immobilisation de plus de 8 jours.",
    "6 téléconsultations par an et par bénéficiaire, 3 séances de soutien psychologique.",
    "Relaimoi : offrir une partie de ses droits d'assistance à domicile à un proche, même non assuré, une fois par an.",
    "Services : tiers payant, Info Devis, Info Contrat, espace client avec remboursements et attestation de tiers payant."
  ],
  sections: [
    {t:"Les avantages du contrat", h:`
      <ul><li>Une offre <b>responsable, modulable et personnalisable</b>, avec 4 niveaux de garanties.</li>
      <li><b>Aucune limite d'âge</b> pour souscrire et <b>aucun questionnaire médical</b>.</li>
      <li><b>Garanties immédiates et viagères</b>.</li>
      <li><b>Cotisation gratuite</b> à partir du 3e enfant.</li>
      <li><b>Remise de 5 %</b> sur la cotisation globale dès 2 assurés au contrat.</li>
      <li>Remboursement en 3 jours, ou tiers payant.</li></ul>
      <p class="note">Optique enfant, naissance bienvenue et orthodontie sont automatiquement masquées pour les assurés de 55 ans et plus sans enfant à charge.</p>`},
    {t:"L'assistance santé", h:`
      <p>La gestion de l'assistance est confiée à <b>Mutuaide Assistance</b>, disponible <b>7 j/7</b>. Elle comprend des services d'information santé, d'accompagnement, l'assistance à domicile et l'assistance en déplacement.</p>
      <table><tr><th>Par an et par bénéficiaire, 2 fois par an</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th><th>Niv. 4</th></tr>
      <tr><td>Aide-ménagère et garde à domicile (enfant, personne dépendante)</td><td>20 h</td><td>25 h</td><td>30 h</td><td>35 h</td></tr>
      <tr><td>Garde d'animaux, livraison de médicaments ou de repas</td><td>300 €</td><td>300 €</td><td>300 €</td><td>300 €</td></tr></table>
      <ul><li>Aide à domicile après une <b>immobilisation de plus de 8 jours</b>, une <b>hospitalisation de plus de 24 heures</b> ou le <b>décès</b> d'un bénéficiaire : aide-ménagère, auxiliaire de vie, garde d'enfants ou petits-enfants de moins de 15 ans, livraison de repas et de médicaments, soutien scolaire.</li>
      <li>Assistance en déplacement à <b>plus de 50 km</b> du domicile.</li>
      <li>Frais médicaux à l'étranger jusqu'à <b>11 000 € par an</b> ; recherche en mer ou en montagne : 4 600 € ; forfait ski : 76 € ; participation aux frais de cercueil : 460 €.</li></ul>`},
    {t:"Téléconsultation, soutien psychologique, accompagnement", h:`
      <ul><li><b>6 téléconsultations</b> par an et par bénéficiaire, avec le partenaire <b>Qare</b> : consultation vidéo avec un généraliste ou un spécialiste, et ordonnance si nécessaire.</li>
      <li>Accès : espace client, site internet (rubrique santé prévoyance), appli mobile, ou directement sur Qare.fr avec un compte au nom du titulaire du contrat.</li>
      <li><b>3 séances de soutien psychologique</b> par an et par bénéficiaire.</li>
      <li><b>Accompagnement médico-social</b> : aide aux démarches et soutien personnalisé en cas de maladie, d'accident ou de décès.</li>
      <li><b>Assistance « jeune maman »</b> : conseils d'une auxiliaire de vie, dans la limite de 6 heures.</li></ul>
      <p class="note">Cas client : Lucie a la grippe et ne trouve pas de médecin disponible. L'assistance l'aide à s'inscrire sur Qare ; elle consulte en vidéo et se fait soigner.</p>`},
    {t:"L'assistance en déplacement en détail", h:`
      <p>Elle s'applique à plus de 50 km du domicile (sans condition de distance pour les accidents de ski et les frais de recherche en montagne ou en mer), et lors de séjours à l'étranger (au-delà de 90 jours, contacter l'assistance).</p>
      <ul><li>Rapatriement sanitaire, transport d'un accompagnant, retour des autres bénéficiaires, transport des animaux et bagages.</li>
      <li>Frais médicaux à l'étranger non remboursés : jusqu'à 11 000 € par an.</li>
      <li>Hospitalisation de plus de 10 jours : transport et hébergement d'un proche.</li>
      <li>Décès : rapatriement du corps, participation aux frais de cercueil et de mise en bière jusqu'à 460 €.</li>
      <li>Retour anticipé en cas d'hospitalisation ou de décès d'un proche, recherche de médicaments ou de prothèses, avance de fonds.</li>
      <li>Ski : frais de descente en traîneau ou hélicoptère, et forfait de ski acheté pour 3 jours minimum, jusqu'à 76 €. Recherche en mer ou en montagne : jusqu'à 4 600 €.</li></ul>`},
    {t:"Relaimoi", h:`
      <p>Un service <b>unique sur le marché</b> : l'assuré peut offrir <b>1 de ses 2 accompagnements</b> d'assistance à domicile à un proche (ascendant, descendant ou conjoint), que ce proche soit assuré ou non. Inclus à tous les niveaux, activable <b>une fois par an</b>.</p>
      <p>Prestations transférables : aide-ménagère et garde à domicile, livraison de repas ou de médicaments et garde des animaux, soutien scolaire, téléassistance, soutien psychologique en cas d'événement grave ou de chimiothérapie ou radiothérapie.</p>
      <p class="note">Exemple : le père d'un assuré ne peut plus s'occuper de son intérieur. Grâce à Relaimoi, il bénéficie d'une aide-ménagère et d'une livraison de repas et de médicaments.</p>`},
    {t:"Les services au quotidien", h:`
      <ul><li><b>Info Devis</b> et <b>Info Contrat</b>.</li>
      <li><b>Espace client et appli mobile</b> : détail des contrats, suivi des remboursements, simulation du reste à charge (hors mutuelle d'entreprise), suivi des demandes, attestation de tiers payant, localisation des opticiens et audioprothésistes partenaires, accès à la téléconsultation, conseils santé.</li>
      <li>L'appli seule permet de recevoir une notification à chaque remboursement et d'envoyer ses documents (factures, devis) en photo.</li>
      <li><b>Mon kiosque santé</b> : service digital de l'espace client donnant accès à des applications et contenus de prévention, bien-être, activité physique et nutrition.</li></ul>`},
    {t:"Le tiers payant en pratique", h:`
      <table><tr><th>Soins</th><th>Comment ça se passe</th></tr>
      <tr><td>Consultations, médicaments, analyses, radios, infirmiers, kinés, soins dentaires, orthodontie des enfants</td><td>L'assuré présente sa carte Vitale et son attestation de tiers payant. Il n'envoie rien : le remboursement est automatique</td></tr>
      <tr><td>Hospitalisation, appareils auditifs, prothèses dentaires, lunettes, lentilles</td><td>Le professionnel demande un accord de prise en charge ; l'assureur lui verse le remboursement. L'assuré ne règle que son éventuel reste à charge</td></tr>
      <tr><td>Implants, médecine douce, opération de la myopie</td><td>L'assuré paie le professionnel, puis envoie la facture originale acquittée pour être remboursé</td></tr></table>`}
  ],
  chiffres: [
    ["Limite d'âge pour souscrire","Aucune, sans questionnaire médical"],
    ["Cotisation gratuite","À partir du 3e enfant"],
    ["Remise sur la cotisation globale","5 % dès 2 assurés"],
    ["Téléconsultations","6 par an et par bénéficiaire"],
    ["Soutien psychologique","3 séances par an"],
    ["Déclenchement de l'aide à domicile","Hospitalisation > 24 h ou immobilisation > 8 jours"],
    ["Aide-ménagère, niveaux 1 à 4","Jusqu'à 20 / 25 / 30 / 35 h"],
    ["Assistance en déplacement","À plus de 50 km du domicile"],
    ["Frais médicaux à l'étranger","Jusqu'à 11 000 € par an"],
    ["Relaimoi","Une fois par an, proche assuré ou non"]
  ],
  qcm: [
    {q:"Existe-t-il une limite d'âge ou un questionnaire médical pour souscrire le contrat santé ?", o:["Ni limite d'âge, ni questionnaire médical","Une limite à 75 ans, sans questionnaire","Un questionnaire médical après 60 ans","Une limite à 65 ans et un questionnaire"], e:"Aucune limite d'âge, aucun questionnaire médical, garanties immédiates et viagères."},
    {q:"À partir de quel enfant la cotisation est-elle gratuite ?", o:["Le 3e enfant","Le 2e enfant","Le 4e enfant","Aucun, chaque enfant cotise"], e:"La cotisation est gratuite pour le 3e enfant et les suivants."},
    {q:"Quelle remise s'applique sur la cotisation globale lorsque le contrat compte au moins 2 assurés ?", o:["5 %","10 %","15 %","2 %"], e:"5 % de remise sur la cotisation globale dès 2 assurés au contrat."},
    {q:"Que signifie « garanties immédiates et viagères » ?", o:["Pas de délai de carence, et les garanties durent toute la vie","Les garanties commencent après 3 mois et durent 10 ans","Le contrat est renouvelé chaque année sous conditions","Les garanties cessent à la retraite"], e:"Immédiates : sans délai de carence. Viagères : maintenues à vie."},
    {q:"Combien de téléconsultations médicales sont incluses par an et par bénéficiaire ?", o:["6","3","12","Illimitées"], e:"6 téléconsultations par an et par bénéficiaire, à tous les niveaux."},
    {q:"Combien de séances de soutien psychologique l'assistance prévoit-elle par an et par bénéficiaire ?", o:["3","6","1","10"], e:"3 séances de soutien psychologique par an et par bénéficiaire."},
    {q:"Après quelle durée d'hospitalisation l'aide à domicile peut-elle être déclenchée ?", o:["Plus de 24 heures","Plus de 8 jours","Plus de 3 jours","Dès la première nuit"], e:"Hospitalisation de plus de 24 heures, ou immobilisation au domicile de plus de 8 jours."},
    {q:"Après quelle durée d'immobilisation au domicile l'aide à domicile peut-elle être déclenchée ?", o:["Plus de 8 jours","Plus de 24 heures","Plus de 15 jours","Plus d'un mois"], e:"Immobilisation de plus de 8 jours, ou hospitalisation de plus de 24 heures."},
    {q:"Combien d'heures d'aide-ménagère ou de garde à domicile le niveau 3 prévoit-il ?", o:["Jusqu'à 30 heures","Jusqu'à 20 heures","Jusqu'à 35 heures","Jusqu'à 25 heures"], e:"Aide-ménagère et garde à domicile : jusqu'à 20, 25, 30, 35 heures selon le niveau, 2 fois par an."},
    {q:"À partir de quelle distance du domicile l'assistance en déplacement intervient-elle ?", o:["Plus de 50 km","Plus de 100 km","Plus de 20 km","Uniquement à l'étranger"], e:"L'assistance aux personnes en déplacement intervient à plus de 50 km du domicile."},
    {q:"Jusqu'à quel montant l'assistance prend-elle en charge les frais médicaux à l'étranger ?", o:["11 000 € par an","4 600 € par an","1 100 € par an","Sans limite"], e:"Frais médicaux à l'étranger : jusqu'à 11 000 € par an."},
    {q:"Que permet le service Relaimoi ?", o:["Étendre l'assistance à domicile à un proche, même non assuré","Transférer son contrat à un proche","Parrainer un proche contre une remise","Faire rembourser les soins d'un proche non assuré"], e:"Relaimoi permet d'offrir une partie de ses droits d'assistance à un ascendant, un descendant ou au conjoint."},
    {q:"Combien de fois par an le service Relaimoi peut-il être activé ?", o:["Une fois par an","Deux fois par an","Sans limite","Une fois sur la durée du contrat"], e:"Relaimoi est activable une fois par an et par contrat."},
    {q:"Le proche qui bénéficie de Relaimoi doit-il être assuré lui aussi ?", o:["Non, il peut être assuré ou non","Oui, sur le même contrat","Oui, sur n'importe quel contrat de l'assureur","Seulement s'il a plus de 70 ans"], e:"Le proche peut être assuré ou non."},
    {q:"Avec quel partenaire se font les téléconsultations incluses dans le contrat santé ?", o:["Qare","Doctolib","Mutuaide","Sévéane"], e:"6 téléconsultations par an et par bénéficiaire via Qare."},
    {q:"Que prévoit l'assistance « jeune maman » ?", o:["Les conseils d'une auxiliaire de vie, dans la limite de 6 heures","Un forfait naissance de 200 €","Une garde d'enfant illimitée","Le remboursement de la maternité"], e:"Organisation et prise en charge des conseils d'une auxiliaire de vie, jusqu'à 6 heures."},
    {q:"Combien d'accompagnements d'assistance à domicile un assuré peut-il offrir à un proche avec Relaimoi ?", o:["1 de ses 2 accompagnements","Les 2","3 par an","Aucun, c'est le proche qui cotise"], e:"L'assuré offre 1 de ses 2 accompagnements personnalisés, une fois par an."},
    {q:"En déplacement, que prévoit l'assistance si l'assuré est hospitalisé plus de 10 jours ?", o:["Le transport et l'hébergement d'un proche","Le remboursement du voyage","Un rapatriement immédiat obligatoire","Rien de particulier"], e:"Hospitalisation supérieure à 10 jours : transport et hébergement d'un proche."},
    {q:"Jusqu'à quel montant l'assistance participe-t-elle aux frais de cercueil et de mise en bière en cas de décès en déplacement ?", o:["460 €","4 600 €","76 €","11 000 €"], e:"Participation aux frais de cercueil et de mise en bière jusqu'à 460 €."},
    {q:"Pour une hospitalisation, comment fonctionne le tiers payant ?", o:["Le professionnel demande un accord de prise en charge, et l'assuré ne règle que son reste à charge","L'assuré paie tout puis envoie la facture","L'assuré envoie sa carte Vitale par courrier","Il n'y a pas de tiers payant à l'hôpital"], e:"Idem pour les appareils auditifs, les prothèses dentaires et l'optique."},
    {q:"Comment est remboursée une séance de médecine douce ?", o:["L'assuré paie le praticien puis envoie la facture originale acquittée","Par tiers payant automatique","Par accord de prise en charge","Elle n'est jamais remboursée"], e:"C'est aussi le cas des implants et de l'opération de la myopie."},
    {q:"Qu'est-ce que « Mon kiosque santé » ?", o:["Un service digital de l'espace client : prévention, bien-être, activité physique, nutrition","Un point de vente en agence","Une borne de remboursement en pharmacie","Le nom du tiers payant"], e:"Il donne accès à des applications et contenus dédiés à la prévention."},
    {q:"Quelle fonction est disponible dans l'appli mobile mais pas dans l'espace client sur ordinateur ?", o:["L'envoi de documents en photo et la notification à chaque remboursement","La consultation des remboursements","L'attestation de tiers payant","La téléconsultation"], e:"L'appli ajoute les notifications de remboursement et l'envoi de factures ou devis en photo."},
    {q:"À quel prestataire est confiée la gestion des garanties d'assistance ?", o:["Mutuaide Assistance","Sévéane","La caisse primaire d'assurance maladie","L'agence du conseiller"], e:"Mutuaide Assistance, joignable 7 j/7."},
    {q:"Que peut faire l'assuré dans son espace client santé ?", o:["Consulter ses remboursements et télécharger son attestation de tiers payant","Modifier lui-même son niveau de garantie","Prendre rendez-vous chez un médecin","Résilier son contrat sans délai"], e:"L'espace client santé sécurisé permet de consulter les remboursements et de télécharger l'attestation de tiers payant."}
  ]
};

CONTENU.c11 = {
  essentiel: [
    "Le frontalier suisse réside en France, travaille en Suisse et rentre chez lui chaque jour ou au moins une fois par semaine.",
    "Il dispose d'un droit d'option entre l'assurance maladie française et la suisse (LAMal) : 3 mois pour choisir, choix irrévocable.",
    "Sans choix dans les 3 mois, il est obligatoirement affilié à l'assurance maladie suisse.",
    "On peut lui souscrire une complémentaire s'il est affilié en France, ou à la LAMal s'il a une carte Vitale (affiliation à la caisse primaire de son domicile).",
    "Depuis 2021, un accident non professionnel soigné en France relève de la législation française : besoin d'une bonne complémentaire et d'une garantie accidents de la vie."
  ],
  sections: [
    {t:"Qui est concerné ?", h:`
      <p>Le <b>travailleur frontalier suisse</b> est un salarié ou un indépendant qui exerce en Suisse, réside en France et y retourne tous les jours ou au moins une fois par semaine.</p>
      <ul><li>La personne qui réside en France et travaille en Suisse, et ses ayants droit.</li>
      <li>Le titulaire d'une rente ou d'une pension suisse qui réside en France, et ses ayants droit.</li>
      <li>Le conjoint et ses ayants droit peuvent figurer sur le contrat du frontalier.</li></ul>`},
    {t:"Le droit d'option", h:`
      <p>Le frontalier choisit entre l'assurance maladie française et l'assurance maladie suisse dans un délai de <b>3 mois</b> à compter de sa prise d'emploi en Suisse ou de son installation en France. Passé ce délai, il est obligatoirement affilié en Suisse. Le choix est <b>irrévocable</b>.</p>
      <p>Il ne s'exerce que dans 4 cas :</p>
      <ul><li>premier emploi en Suisse ;</li>
      <li>reprise d'activité en Suisse après une période de chômage ;</li>
      <li>passage du statut de travailleur à celui de pensionné ;</li>
      <li>installation en France.</li></ul>
      <p>Le choix dépend de son souhait de se faire soigner en Suisse ou non, et de l'option la plus intéressante selon sa situation familiale et ses revenus.</p>`},
    {t:"La prise en charge des soins", h:`
      <ul><li><b>En France</b> : mêmes conditions et mêmes taux que les autres assurés sociaux.</li>
      <li><b>En Suisse</b> : il peut choisir un médecin traitant en Suisse et consulter sans autorisation préalable de sa caisse. Les soins urgents lors d'un séjour temporaire peuvent être remboursés sur la base des tarifs français ou suisses.</li></ul>
      <p class="note">Depuis le 1er janvier 2021, un accident non professionnel (accident domestique, sport…) soigné en France n'est plus pris en charge par la caisse accident suisse mais selon la législation française. D'où l'intérêt d'une bonne complémentaire et d'une garantie accidents de la vie.</p>`},
    {t:"Peut-on lui souscrire une complémentaire ?", h:`
      <table><tr><th>Affiliation</th><th>Souscription possible ?</th><th>Régime à retenir</th></tr>
      <tr><td>Sécurité sociale française</td><td>Oui</td><td>Régime général, option « Frontaliers Suisses » dans l'outil de devis</td></tr>
      <tr><td>LAMal (régime obligatoire suisse), avec carte Vitale</td><td>Oui, s'il est affilié à la caisse primaire de son domicile pour les dépenses en France</td><td>Régime « Frontaliers Suisses »</td></tr>
      <tr><td>LAMal sans affiliation à la caisse primaire française</td><td>Non</td><td>–</td></tr></table>
      <p>Le frontalier affilié à la LAMal a alors une carte Vitale et une carte LAMal. Si l'attestation de droits porte la mention « RL frontalier », on retient le <b>régime local</b>.</p>
      <p class="note">La LAMal est gérée par plusieurs assureurs suisses (Helsana, Swica, Sanitas, CSS…).</p>`}
  ],
  chiffres: [
    ["Délai pour exercer le droit d'option","3 mois"],
    ["Caractère du choix","Irrévocable"],
    ["Sans choix dans le délai","Affiliation obligatoire en Suisse"],
    ["Retour au domicile du frontalier","Chaque jour ou au moins une fois par semaine"],
    ["Régime obligatoire suisse","LAMal"],
    ["Mention qui impose le régime local","« RL frontalier » sur l'attestation"],
    ["Date du changement pour les accidents non professionnels","1er janvier 2021"]
  ],
  qcm: [
    {q:"Selon la Sécurité sociale, à quelle fréquence minimale un travailleur frontalier suisse doit-il rentrer à son domicile en France ?", o:["Au moins une fois par semaine","Au moins une fois par mois","Chaque soir, obligatoirement","Au moins une fois par an"], e:"Il retourne en France tous les jours ou au moins une fois par semaine."},
    {q:"De combien de temps dispose un frontalier suisse pour exercer son droit d'option entre l'assurance maladie française et la suisse ?", o:["3 mois","1 mois","6 mois","1 an"], e:"3 mois à compter de la prise d'emploi en Suisse ou de l'installation en France."},
    {q:"Que se passe-t-il si un frontalier suisse n'exerce pas son droit d'option dans le délai ?", o:["Il est obligatoirement affilié à l'assurance maladie suisse","Il est affilié automatiquement en France","Il peut choisir plus tard sans condition","Il n'est couvert par aucun régime"], e:"Passé le délai de 3 mois, l'affiliation en Suisse est obligatoire."},
    {q:"Un frontalier suisse peut-il revenir sur son choix d'assurance maladie une fois l'option exercée ?", o:["Non, le choix est irrévocable","Oui, chaque année","Oui, à la date anniversaire de son contrat de travail","Oui, s'il change d'employeur"], e:"L'option, une fois exercée, a un caractère irrévocable."},
    {q:"Dans lequel de ces cas le droit d'option du frontalier suisse peut-il s'exercer ?", o:["Un premier emploi en Suisse","Un changement d'employeur en Suisse","Un déménagement au sein de la France","Une augmentation de salaire"], e:"4 cas : premier emploi en Suisse, reprise après chômage, passage au statut de pensionné, installation en France."},
    {q:"Comment s'appelle le régime obligatoire d'assurance maladie en Suisse ?", o:["La LAMal","La PUMA","La CPAM suisse","La MSA"], e:"La LAMal, gérée par plusieurs assureurs (Helsana, Swica, Sanitas, CSS…)."},
    {q:"Un frontalier affilié à la LAMal peut-il souscrire une complémentaire santé française ?", o:["Oui, s'il a une carte Vitale grâce à une affiliation à la caisse primaire de son domicile","Non, jamais","Oui, sans aucune condition","Seulement s'il est retraité"], e:"Il faut qu'il soit détenteur d'une carte Vitale (affiliation à la CPAM du domicile pour ses dépenses en France)."},
    {q:"Quel régime retenir pour un frontalier dont l'attestation de droits porte la mention « RL frontalier » ?", o:["Le régime local","Le régime général","Le régime agricole","Le régime des indépendants"], e:"Si l'attestation porte « RL frontalier », on retient le régime local."},
    {q:"Depuis 2021, comment est pris en charge un frontalier suisse soigné en France après un accident de sport ?", o:["Selon la législation française, et non plus par la caisse accident suisse","Toujours par la caisse accident suisse","Uniquement par sa complémentaire","Il n'est plus pris en charge du tout"], e:"Depuis le 1er janvier 2021, l'accident non professionnel soigné en France relève de la législation française : d'où l'intérêt d'une bonne complémentaire et d'une garantie accidents de la vie."},
    {q:"Un frontalier suisse peut-il consulter un médecin en Suisse sans autorisation préalable de sa caisse française ?", o:["Oui, généraliste ou spécialiste","Non, il lui faut toujours une autorisation","Seulement en cas d'urgence","Seulement un généraliste"], e:"Il peut consulter sans autorisation préalable, et même choisir un médecin traitant en Suisse."}
  ]
};
