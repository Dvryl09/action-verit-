var joueurs = new Array();
var indexJoueurActuel = 0;
var rotationActuelle = 0;
var enCoursDeRotation = false;
var dernierType = null;

var defisDejaTires = {
    action: new Array(),
    verite: new Array()
};

var defisPerso = {
    action: new Array(),
    verite: new Array()
};

try {
    var sauvegarde = localStorage.getItem('defis_couple_perso');
    if (sauvegarde) {
        var parsed = JSON.parse(sauvegarde);
        if (parsed && Array.isArray(parsed.action) && Array.isArray(parsed.verite)) {
            defisPerso = parsed;
        }
    }
} catch (e) {}

var defisBase = {
    couple_romantique: {
        action: [
            "Embrasse ton/ta partenaire lentement dans le cou pendant 30 secondes.",
            "Fais un massage sensuel des épaules ou du dos pendant 2 minutes.",
            "Murmure à son oreille ce que tu préfères physiquement chez lui/elle.",
            "Enlève un vêtement de ton choix ou fais-le enlever à ton/ta partenaire.",
            "Regarde ton/ta partenaire droit dans les yeux sans parler pendant 1 minute, puis embrasse-le/la.",
            "Fais-lui un câlin sans le/la lâcher pendant 1 minute.",
            "Décris en trois phrases pourquoi tu es tombé(e) amoureux/amoureuse de lui/elle.",
            "Embrasse son front, ses joues, puis ses lèvres.",
            "Prends ses mains et danse avec lui/elle pendant une minute.",
            "Donne-lui cinq petits bisous sur les parties du visage qu'il/elle préfère.",
            "Chuchote-lui un surnom amoureux que tu aimerais lui donner.",
            "Reproduis votre premier rendez-vous en quelques secondes.",
            "Fais une déclaration d'amour comme si vous étiez dans un film romantique.",
            "Regarde-le/la pendant 30 secondes sans sourire, puis embrasse-le/la.",
            "Dis-lui trois choses que tu aimerais accomplir avec lui/elle.",
            "Fais-lui un compliment sincère sans utiliser le mot beau ou belle.",
            "Pose ta tête sur ses genoux et demande-lui une caresse.",
            "Embrasse sa main comme dans un film romantique.",
            "Raconte votre plus beau souvenir en imitant sa voix.",
            "Fais-lui un massage des mains pendant une minute.",
            "Choisis une chanson et chante quelques paroles en le/la regardant.",
            "Donne-lui un baiser de 20 secondes.",
            "Serre ton/ta partenaire dans tes bras et dis-lui quelque chose que tu n'as jamais osé dire.",
            "Laisse ton/ta partenaire choisir un endroit où recevoir un bisou.",
            "Fais une déclaration d'amour en utilisant uniquement cinq mots.",
            "Décris votre vie idéale dans cinq ans.",
            "Fais semblant de le/la séduire comme si vous veniez de vous rencontrer.",
            "Donne-lui trois raisons pour lesquelles tu ne voudrais pas le/la perdre.",
            "Fais-lui un bisou surprise sur la joue.",
            "Inventez ensemble un nouveau surnom de couple.",
            "Écris un mot doux du bout du doigt sur le dos de ton/ta partenaire et fais-lui deviner.",
            "Embrasse délicatement chaque doigt de sa main droite.",
            "Fais-lui un massage du cuir chevelu pendant 1 minute.",
            "Allongez-vous l'un contre l'autre et respirez au même rythme pendant 45 secondes.",
            "Dis-lui ce que tu ressentais exactement lors de votre premier baiser.",
            "Fais-lui un baiser papillon avec tes cils sur sa joue.",
            "Prends son visage entre tes mains et dis-lui pourquoi il/elle est unique.",
            "Donne-lui un baiser sur le bout du nez, puis sur le menton.",
            "Raconte un rêve que tu as fait où il/elle apparaissait.",
            "Fais-lui un massage des pieds ou des mollets pendant 2 minutes.",
            "Mime une scène d'amour célèbre et fais-la deviner à ton/ta partenaire.",
            "Ferme les yeux et laisse ton/ta partenaire guider tes mains sur son visage.",
            "Promets-lui une sortie surprise à réaliser ce mois-ci.",
            "Embrasse la paume de sa main et referme ses doigts dessus.",
            "Fais-lui un compliment sur sa personnalité que tu ne lui as jamais fait.",
            "Tenez-vous front contre front les yeux fermés pendant 30 secondes.",
            "Décris le vêtement ou le style dans lequel tu le/la trouves irrésistible.",
            "Donne-lui trois baisers de plus en plus lents.",
            "Fais un vœu à voix haute pour votre couple.",
            "Pose ta main sur son cœur pendant 30 secondes en le/la regardant."
        ],
        verite: [
            "Quel est ton plus beau souvenir intime avec moi ?",
            "Quelle partie de mon corps préfères-tu embrasser ou caresser ?",
            "Quel est le moment où tu m'as trouvé(e) le/la plus irrésistible ?",
            "Quelle attention ou caresse te fait immédiatement monter le désir ?",
            "As-tu déjà rêvé d'un moment intime dans un endroit insolite avec moi ?",
            "Quelle a été ta toute première impression en me voyant ?",
            "Qu'est-ce qui te fait le plus craquer chez moi ?",
            "Quel est ton souvenir préféré de notre relation ?",
            "As-tu déjà été jaloux/jalouse sans me le montrer ?",
            "Quelle chanson te fait penser à moi ?",
            "Quelle est la chose la plus romantique que tu aimerais que je fasse ?",
            "Quel surnom aimerais-tu que je t'attribue ?",
            "As-tu déjà imaginé notre mariage ?",
            "Quel endroit aimerais-tu visiter avec moi ?",
            "Quelle est ta plus grande peur dans notre relation ?",
            "Quel est le plus beau compliment que je t'ai fait ?",
            "Qu'est-ce que tu aimerais que je fasse plus souvent pour toi ?",
            "As-tu déjà pleuré à cause de moi ?",
            "Quelle qualité chez moi admires-tu le plus ?",
            "Si tu pouvais revivre un seul moment avec moi, lequel choisirais-tu ?",
            "Qu'est-ce qui te manque le plus lorsque nous sommes séparés ?",
            "Quelle est la chose que tu n'oses pas me demander ?",
            "As-tu déjà imaginé notre avenir ensemble ?",
            "Quel geste de ma part te rassure immédiatement ?",
            "Quelle est ta plus belle preuve d'amour reçue ?",
            "Quel est ton plus grand rêve à réaliser à deux ?",
            "Qu'est-ce qui pourrait te faire tomber encore plus amoureux/amoureuse de moi ?",
            "As-tu déjà caché une petite jalousie pour éviter une dispute ?",
            "Quelle habitude de moi trouves-tu adorable ?",
            "Si tu devais me décrire en trois mots, lesquels choisirais-tu ?",
            "À quel moment précis as-tu compris que tu étais amoureux/amoureuse de moi ?",
            "Quel est le petit détail physique chez moi que tu trouves le plus charmant ?",
            "Quelle est la soirée passée ensemble qui t'a le plus marqué(e) ?",
            "Si nous avions une journée entière sans aucune obligation, comment l'organiserais-tu ?",
            "Quelle est la preuve d'affection quotidienne dont tu ne pourrais plus te passer ?",
            "Quel voyage en amoureux serait le sommet du romantisme pour toi ?",
            "As-tu gardé un objet ou un message lié au début de notre histoire ?",
            "Qu'est-ce qui te fait sourire automatiquement quand tu penses à moi ?",
            "Quelle est la chose la plus touchante que j'aie dite à ton sujet ?",
            "Comment imagines-tu notre week-end parfait à deux ?",
            "Quel plat ou dîner aux chandelles aimerais-tu que je te prépare ?",
            "Quelle est la qualité que nous avons en commun qui rend notre couple fort ?",
            "Si tu devais écrire un livre sur nous, quel en serait le titre ?",
            "Quel moment de la journée préfères-tu partager avec moi ?",
            "As-tu déjà raconté notre rencontre avec fierté à tes proches ?",
            "Quelle activité nouvelle aimerais-tu que l'on teste en duo ?",
            "Qu'est-ce qui te fait sentir le/la plus aimé(e) au quotidien ?",
            "Quel est ton plus beau fou rire avec moi ?",
            "Si nous pouvions figer un instant précis de notre vie, lequel choisirais-tu ?",
            "Quelle promesse aimerais-tu que l'on se fasse ce soir ?"
        ]
    },

    couple_torride: {
        action: [
            "Embrasse ton/ta partenaire partout où tu le souhaites pendant 1 minute, sauf sur la bouche.",
            "Retire un sous-vêtement sans utiliser tes mains (ou laisse ton/ta partenaire le faire).",
            "Fais une danse très lente et collée contre ton/ta partenaire pendant 45 secondes.",
            "Bande les yeux de ton/ta partenaire et fais-lui deviner avec quelle partie de ton corps tu le/la touches.",
            "Mime ou montre précisément la position que tu aimerais essayer ce soir.",
            "Embrasse passionnément ton/ta partenaire en lui tenant les mains au-dessus de la tête.",
            "Murmure à son oreille ton envie la plus romantique et sensuelle.",
            "Fais un massage du dos avec une ambiance romantique pendant 2 minutes.",
            "Regarde ton/ta partenaire dans les yeux et décris ce qui te plaît le plus chez lui/elle.",
            "Fais une danse de séduction pendant 30 secondes.",
            "Embrasse ton/ta partenaire pendant 30 secondes sans utiliser tes mains.",
            "Laisse ton/ta partenaire choisir où te donner trois bisous.",
            "Décris une soirée romantique et sensuelle que tu aimerais vivre à deux.",
            "Fais semblant de séduire ton/ta partenaire comme au premier rendez-vous.",
            "Approche-toi de son oreille et murmure un compliment particulièrement osé.",
            "Choisis une musique sensuelle et danse pour ton/ta partenaire.",
            "Fais-lui un massage de la nuque pendant une minute.",
            "Donne-lui un baiser passionné de 20 secondes.",
            "Laisse ton/ta partenaire te donner un défi de séduction.",
            "Fais deviner à ton/ta partenaire où tu souhaites recevoir un bisou.",
            "Décris ton rendez-vous intime idéal sans rien oublier de l'ambiance.",
            "Fais une déclaration de désir en chuchotant.",
            "Échangez un regard intense pendant 45 secondes sans parler.",
            "Laisse ton/ta partenaire choisir une zone non intime pour un massage.",
            "Fais trois compliments sensuels à ton/ta partenaire.",
            "Propose un jeu de séduction que vous pourriez essayer ensemble.",
Utilisez le code avec précaution.
"Embrasse ton/ta partenaire lentement pendant 45 secondes.",
"Fais une petite danse de séduction en gardant le contact visuel.",
"Demande à ton/ta partenaire ce qui lui ferait plaisir pour la suite de la soirée.",
"Choisis un endroit où tu aimerais recevoir un baiser et laisse ton/ta partenaire décider.",
"Caresse lentement l'intérieur des cuisses ou les hanches de ton/ta partenaire pendant 45 secondes.",
"Déboutonne ou retire un vêtement de ton/ta partenaire uniquement avec tes dents ou tes lèvres.",
"Mordille doucement le lobe de l'oreille puis le cou de ton/ta partenaire pendant 30 secondes.",
"Assieds-toi sur les genoux de ton/ta partenaire face à lui/elle et embrasse-le/la pendant 1 minute.",
"Fais glisser un glaçon (ou le bout de tes doigts) le long de sa colonne vertébrale ou de son torse.",
"Laisse ton/ta partenaire te toucher où il/elle veut pendant 1 minute sans que tu puisses bouger.",
"Décris en détail à son oreille ce que tu vas lui faire une fois le jeu terminé.",
"Embrasse le bas de son ventre ou ses hanches pendant 30 secondes.",
"Fais un strip-tease lent en retirant au moins deux vêtements ou accessoires.",
"Attache ou maintiens doucement les poignets de ton/ta partenaire pendant que tu l'embrasses.",
"Trace le contour de ses lèvres avec ta langue avant de l'embrasser profondément.",
"Allonge ton/ta partenaire et parcours son corps de baisers des épaules jusqu'aux genoux.",
"Laisse ton/ta partenaire choisir une position dans laquelle vous devez rester collés 1 minute.",
"Chuchote trois mots très crus ou excitants qui te font monter le désir.",
"Fais un massage sensuel des fesses ou des cuisses pendant 1 minute.",
"Enlève ton haut (ou laisse ton/ta partenaire le faire) et colle ton buste contre le sien.",
"Impose un rythme de baisers : trois doux, deux lents et un très passionné.",
"Demande à ton/ta partenaire de fermer les yeux et surprends-le/la avec une caresse inattendue.",
"Montre avec tes mains exactement comment tu aimes être caressé(e).",
"Donne un ordre sensuel à ton/ta partenaire qu'il/elle doit exécuter immédiatement."
],
verite: [
"Quel est ton plus grand fantasme sexuel que nous n'avons pas encore réalisé ?",
"Quelle est la chose la plus excitante que je te fasse au lit ?",
"Dans quel endroit public ou interdit aimerais-tu qu'on fasse l'amour ?",
"Préfères-tu prendre le contrôle ou te laisser dominer pendant l'amour ?",
"Quel accessoire ou jeu intime aimerais-tu intégrer dans notre chambre ?",
"À quel moment de la journée as-tu le plus envie de moi et pourquoi ?",
"Quelle tenue me rend le/la plus séduisant(e) à tes yeux ?",
"Quel est ton plus grand fantasme romantique et sensuel ?",
"Quel type de baiser préfères-tu ?",
"Quelle partie de mon corps attire le plus ton regard ?",
"As-tu déjà imaginé une soirée particulièrement osée avec moi ?",
"Quel est l'endroit le plus insolite où tu aimerais m'embrasser ?",
"Préfères-tu les bisous doux ou les baisers passionnés ?",
"Qu'est-ce qui te donne le plus envie de me séduire ?",
"Quelle est la chose la plus audacieuse que tu aimerais essayer en couple ?",
"As-tu déjà eu envie de m'embrasser à un moment où ce n'était pas prévu ?",
"Quelle ambiance préfères-tu pour un moment intime ?",
"Quel compliment sensuel aimerais-tu entendre de ma bouche ?",
"Quelle est ta plus grande envie secrète concernant notre intimité ?",
"Préfères-tu les surprises romantiques ou les initiatives spontanées ?",
"Qu'est-ce qui te fait perdre tes moyens lorsque je te regarde ?",
"Quelle expérience intime aimerais-tu découvrir avec moi ?",
"As-tu déjà imaginé notre première nuit ensemble avant qu'elle arrive ?",
"Quel est ton plus grand déclencheur de désir ?",
"Quel rôle aimerais-tu prendre dans un jeu de séduction ?",
"Préfères-tu commencer par des caresses ou par des baisers ?",
"Quelle est la chose la plus folle que tu serais prêt(e) à faire par amour ?",
"As-tu déjà eu un fantasme que tu n'as jamais osé partager ?",
"Quel endroit privé serait idéal pour une soirée torride ?",
"Quelle est la chose que tu aimerais que je prenne davantage l'initiative de faire ?",
"Qu'est-ce qui te plaît le plus dans nos moments intimes ?",
"Quel genre de surprise pourrait te faire rougir ?",
"As-tu déjà voulu me dire quelque chose de très osé sans oser le faire ?",
"Quelle est ta limite à ne jamais dépasser dans un jeu intime ?",
"Quel nouveau jeu de couple aimerais-tu découvrir avec moi ?",
"Quelle est ta position préférée avec moi et qu'est-ce qui te plaît le plus dedans ?",
"As-tu déjà eu un rêve érotique impliquant nous deux dans un décor inhabituel ?",
"Quelle zone érogène chez toi est la plus sensible aux caresses ou aux baisers ?",
"Préfères-tu les rapports lents et sensuels ou intenses et passionnés ?",
"Quel scénario ou jeu de rôle aimerais-tu que l'on joue ensemble ?",
"Quelle est la chose la plus osée que tu aies faite par désir pour moi ?",
"Aimes-tu que je te parle pendant nos moments intimes, et que préfères-tu entendre ?",
"Quel est le meilleur moment intime que nous ayons partagé jusqu'à aujourd'hui ?",
"Si tu devais choisir une musique pour accompagner nos ébats, laquelle mettrais-tu ?",
"Quelle partie de ton corps aimerais-tu que je caresse plus longtemps ?",
"As-tu déjà eu envie de moi dans un endroit où il y avait du monde autour ?",
"Préfères-tu faire l'amour dans le noir, à la lumière tamisée ou en plein jour ?",
"Quel est le geste ou la caresse qui te fait atteindre le plaisir le plus rapidement ?",
"Y a-t-il une pratique ou une idée que tu es curieux/curieuse d'essayer avec moi ?",
"Qu'est-ce qui te fait immédiatement comprendre que j'ai envie de toi ?",
"Aimerais-tu que l'on se filme ou que l'on prenne des photos intimes rien que pour nous ?",
"Quelle est la durée idéale d'une nuit torride selon toi ?",
"Quel sous-vêtement ou quelle tenue aimerais-tu me voir porter ce soir ?",
"Quelle est la première chose à laquelle tu penses quand tu me vois sortir de la douche ?",
"Si tu pouvais me demander n'importe quelle faveur intime ce soir sans refus possible, laquelle choisirais-tu ?"
]
}

function majStatsPerso() {
    var total = defisPerso.action.length + defisPerso.verite.length;
    document.getElementById('custom-stats').textContent =
        total + " défi(s) enregistré(s) (" + defisPerso.action.length + " Action, " + defisPerso.verite.length + " Vérité)";
}

majStatsPerso();

function ajouterJoueur() {
    var input = document.getElementById('player-input');
    var nom = input.value.trim();
    if (nom !== "") {
        joueurs.push(nom);
        input.value = "";
        afficherJoueurs();
        input.focus();
    }
}

function supprimerJoueur(index) {
    joueurs.splice(index, 1);
    afficherJoueurs();
}

function afficherJoueurs() {
    var liste = document.getElementById('player-list');
    liste.innerHTML = "";
    for (var i = 0; i < joueurs.length; i++) {
        var tag = document.createElement('div');
        tag.className = 'player-tag';
        tag.innerHTML = joueurs[i] + ' <span onclick="supprimerJoueur(' + i + ')">×</span>';
        liste.appendChild(tag);
    }
}

function ajouterDefiPerso() {
    var type = document.getElementById('custom-type').value;
    var input = document.getElementById('custom-text');
    var texte = input.value.trim();

    if (texte !== "") {
        defisPerso[type].push(texte);
        try {
            localStorage.setItem('defis_couple_perso', JSON.stringify(defisPerso));
        } catch (e) {}
        input.value = "";
        majStatsPerso();
        input.focus();
    }
}

function effacerDefisPerso() {
    if (confirm("Supprimer tous tes défis personnalisés enregistrés ?")) {
        defisPerso = { action: new Array(), verite: new Array() };
        try {
            localStorage.removeItem('defis_couple_perso');
        } catch (e) {}
        majStatsPerso();
    }
}

function obtenirPoolDefis(type) {
    var mode = document.getElementById('categorie').value;
    if (mode === 'perso_uniquement') {
        return defisPerso[type];
    } else {
        return defisPerso[type].concat(defisBase[mode][type]);
    }
}

function commencerPartie() {
    var inputRestant = document.getElementById('player-input');
    if (inputRestant.value.trim() !== "") {
        ajouterJoueur();
    }

    if (joueurs.length < 2) {
        alert("Ajoute au moins 2 prénoms pour commencer !");
        return;
    }
    var mode = document.getElementById('categorie').value;
    if (mode === 'perso_uniquement' && (defisPerso.action.length === 0 || defisPerso.verite.length === 0)) {
        alert("En mode 'Uniquement mes défis', ajoute au moins 1 Action et 1 Vérité !");
        return;
    }

    indexJoueurActuel = 0;
    dernierType = null;
    defisDejaTires = { action: new Array(), verite: new Array() };

    document.getElementById('setup-screen').style.display = 'none';
    document.getElementById('game-screen').style.display = 'block';
    document.getElementById('current-player').textContent = joueurs[indexJoueurActuel];
    document.getElementById('spin-btn').textContent = "🎡 Tourner pour " + joueurs[indexJoueurActuel];
    document.getElementById('next-hint').textContent = "Premier tour : hasard total";
    document.getElementById('type-badge').style.display = 'none';
    document.getElementById('affichage').textContent = "Tourne la roue pour découvrir ton gage !";
}

function retourAccueil() {
    document.getElementById('game-screen').style.display = 'none';
    document.getElementById('setup-screen').style.display = 'block';
}

function tournerRoue() {
    if (enCoursDeRotation) return;
    enCoursDeRotation = true;

    var spinBtn = document.getElementById('spin-btn');
    var badge = document.getElementById('type-badge');
    var affichage = document.getElementById('affichage');
    var wheel = document.getElementById('wheel');

    spinBtn.disabled = true;
    badge.style.display = 'none';
    affichage.textContent = "La roue tourne...";

    var resultatChoisi;
    if (dernierType === 'action') {
        resultatChoisi = 'verite';
    } else if (dernierType === 'verite') {
        resultatChoisi = 'action';
    } else {
        resultatChoisi = Math.random() < 0.5 ? 'action' : 'verite';
    }
    dernierType = resultatChoisi;

    var margeSecurite = 15;
    var decalageDansSegment = Math.floor(Math.random() * (90 - 2 * margeSecurite)) + margeSecurite;
    var segmentPair = Math.random() < 0.5 ? 0 : 180;

    var angleCible;
    if (resultatChoisi === 'action') {
        angleCible = segmentPair + decalageDansSegment;
    } else {
        angleCible = segmentPair + 90 + decalageDansSegment;
    }

    var angleFinalRoue = (360 - angleCible) % 360;
    var positionActuelleMod = rotationActuelle % 360;
    var deltaAngle = (angleFinalRoue - positionActuelleMod + 360) % 360;
    var toursComplets = (Math.floor(Math.random() * 3) + 5) * 360;

    rotationActuelle += toursComplets + deltaAngle;
    wheel.style.transform = "rotate(" + rotationActuelle + "deg)";

    setTimeout(function() {
        afficherDefi(resultatChoisi);

        indexJoueurActuel = (indexJoueurActuel + 1) % joueurs.length;
        document.getElementById('current-player').textContent = joueurs[indexJoueurActuel];
        spinBtn.textContent = "🎡 Tourner pour " + joueurs[indexJoueurActuel];

        var prochainType = (dernierType === 'action') ? 'Vérité' : 'Action';
        document.getElementById('next-hint').textContent = "Prochain tour : " + prochainType + " (alternance chic)";

        spinBtn.disabled = false;
        enCoursDeRotation = false;
    }, 3200);
}

function afficherDefi(choix) {
    var poolComplet = obtenirPoolDefis(choix);
    var disponibles = poolComplet.filter(function(item) {
        return defisDejaTires[choix].indexOf(item) === -1;
    });

    if (disponibles.length === 0) {
        defisDejaTires[choix] = new Array();
        disponibles = poolComplet;
    }

    var question = disponibles[Math.floor(Math.random() * disponibles.length)];
    defisDejaTires[choix].push(question);

    var badge = document.getElementById('type-badge');
    var affichage = document.getElementById('affichage');

    badge.style.display = 'inline-block';
    if (choix === 'action') {
        badge.textContent = 'ACTION';
        badge.className = 'badge badge-action';
    } else {
        badge.textContent = 'VÉRITÉ';
        badge.className = 'badge badge-verite';
    }

    affichage.textContent = question;
}
