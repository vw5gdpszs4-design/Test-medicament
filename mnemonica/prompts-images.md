# Mnemonica — prompts pour générer les 52 images

Le Mnemonica est l'ordre de jeu mémorisé de Juan Tamariz. Chaque image relie une carte à sa position grâce à trois codes fixes :

| Élément | Ce qu'il représente | Code visuel |
|---|---|---|
| **Personnage** | Valeur de la carte | 2 à 10 = le chiffre en personnage vivant · As = aviateur rétro (« l'As ») · Valet = valet en livrée · Dame = dame en robe de reine · Roi = roi barbu couronné |
| **Couleur** | Enseigne | ♣ vert + trèfles · ♥ rouge + cœurs · ♠ noir + piques · ♦ orange + losanges |
| **Scène** | Position (1 à 52) | Un objet ou un lieu lié au nombre (voir la table) |

## Table des 52 associations

| # | Carte | Scène de position | Pourquoi |
|---|---|---|---|
| 1 | 4♣ | Formule 1 | F**1** |
| 2 | 2♥ | Tandem | 2 places |
| 3 | 7♦ | Tricycle | 3 roues |
| 4 | 3♣ | 4x4 | 4x**4** |
| 5 | 4♥ | Étoile de mer | 5 branches |
| 6 | 6♦ | Ruche | alvéoles à 6 côtés |
| 7 | A♠ | Arc-en-ciel | 7 couleurs |
| 8 | 5♥ | Pieuvre | 8 tentacules |
| 9 | 9♠ | Cigogne qui livre un bébé | 9 mois |
| 10 | 2♠ | Bowling | 10 quilles |
| 11 | Q♥ | Football | 11 joueurs |
| 12 | 3♦ | Horloge qui sonne minuit | 12 coups |
| 13 | Q♣ | Chat noir, échelle, miroir brisé | vendredi 13 |
| 14 | 8♥ | Feux d'artifice sur la tour Eiffel | 14 juillet |
| 15 | 6♠ | Rugby | XV de France |
| 16 | 5♠ | Télé écran large | 16/9 |
| 17 | 9♥ | Remise du bac, toque lancée | bac à 17 ans |
| 18 | K♣ | Urne de vote | majorité à 18 ans |
| 19 | 2♦ | Golf | le 19e trou |
| 20 | J♥ | Copie notée 20/20 | 20/20 |
| 21 | 3♠ | Robot futuriste | 21e siècle |
| 22 | 8♠ | Voiture de police | « 22, v'là les flics ! » |
| 23 | 6♥ | Basket, maillot n° 23 | le 23 du basket |
| 24 | 10♣ | Lingots d'or | 24 carats |
| 25 | 5♦ | Sapin de Noël | 25 décembre |
| 26 | K♦ | Lettres de l'alphabet en bois | 26 lettres |
| 27 | 2♣ | Rock star, guitare électrique | le « club des 27 » |
| 28 | 3♥ | Astronaute sur la Lune | cycle lunaire de 28 jours |
| 29 | 8♦ | Grenouille qui saute | 29 février (année bissextile) |
| 30 | 5♣ | Pont du Gard | département 30 |
| 31 | K♠ | Citrouille d'Halloween | 31 octobre |
| 32 | J♦ | Dentiste | 32 dents |
| 33 | 8♣ | Platine vinyle | 33 tours |
| 34 | 10♠ | Joutes nautiques de Sète | Hérault (34) |
| 35 | K♥ | Appareil photo argentique | pellicule 35 mm |
| 36 | J♣ | Voir 36 chandelles | l'expression |
| 37 | 7♠ | Thermomètre à 37,2 | fièvre |
| 38 | 10♥ | Téléphérique de montagne | Isère (38) |
| 39 | A♦ | Grand escalier | « Les 39 marches » |
| 40 | 4♠ | Grotte au trésor | Ali Baba et les 40 voleurs |
| 41 | 7♥ | Château de Chambord | Loir-et-Cher (41) |
| 42 | 4♦ | Marathon | 42 km |
| 43 | A♣ | Volcan | Haute-Loire (43) |
| 44 | 9♣ | Éléphant mécanique géant | Nantes (44) |
| 45 | J♠ | Jukebox | 45 tours |
| 46 | Q♦ | Double hélice d'ADN | 46 chromosomes |
| 47 | 7♣ | Pruneaux | Agen, Lot-et-Garonne (47) |
| 48 | Q♠ | Sablier | 48 heures |
| 49 | 10♦ | Hémicycle de l'Assemblée | le 49.3 |
| 50 | 6♣ | Pile ou face | fifty-fifty |
| 51 | A♥ | Champagne | Marne (51) |
| 52 | 9♦ | Chapeau de magicien d'où jaillissent des cartes | 52 cartes |

---

## Prompt 1 : cartes 1 à 13

```
Tu vas générer 13 images pour une application d'apprentissage du Mnemonica (l'ordre de jeu mémorisé de Juan Tamariz). Chaque image associe une carte à jouer à sa position dans le jeu grâce à une scène mnémotechnique.

RÈGLES DE STYLE (identiques pour toutes les images) :
- Format carré 1:1. Illustration 3D cartoon, couleurs vives, éclairage doux, fond simple et épuré. Un seul sujet central, lisible même en petit format.
- Scène drôle, exagérée, facile à retenir.
- PERSONNAGE = valeur de la carte : de 2 à 10, c'est le chiffre lui-même transformé en personnage vivant (bras, jambes, grands yeux expressifs) ; As = un aviateur rétro avec casque en cuir et lunettes (« l'As du pilotage ») ; Valet = un jeune valet en livrée ; Dame = une dame en robe de reine ; Roi = un roi barbu avec une couronne.
- COULEUR = enseigne de la carte : Trèfle ♣ = personnage vert décoré de trèfles ; Cœur ♥ = rouge décoré de cœurs ; Pique ♠ = noir décoré de piques ; Carreau ♦ = orange décoré de losanges. Le symbole de l'enseigne doit aussi apparaître sur l'objet principal de la scène.
- SCÈNE = position de la carte (indiquée entre parenthèses). Elle doit être immédiatement reconnaissable.
- En bas de l'image, un petit bandeau blanc avec seulement le texte « position · carte » (exemple : « 1 · 4♣ »). Aucun autre texte, sauf si la description en demande un.

Génère les images une par une, dans l'ordre, une image par carte. Si tu ne peux en générer qu'une par réponse, passe à la suivante quand j'écris « suite ».

1 · 4♣ (1 = Formule 1) : un chiffre 4 vert pilote une Formule 1 à pleine vitesse. Un énorme logo trèfle orne le capot de la voiture.
2 · 2♥ (2 = tandem) : un chiffre 2 rouge pédale à l'avant d'un tandem. Des petits cœurs s'envolent derrière les roues.
3 · 7♦ (3 = tricycle) : un chiffre 7 orange, trop grand pour lui, roule sur un tricycle d'enfant dont les roues sont décorées de losanges.
4 · 3♣ (4 = 4x4) : un chiffre 3 vert conduit un 4x4 qui éclabousse de la boue. La roue de secours porte un grand trèfle.
5 · 4♥ (5 = étoile de mer) : un chiffre 4 rouge sur une plage serre dans ses bras une étoile de mer géante à 5 branches couverte de cœurs.
6 · 6♦ (6 = ruche aux alvéoles hexagonales) : un chiffre 6 orange en tenue d'apiculteur récolte du miel dans une ruche géante. Les abeilles ont des losanges sur le dos.
7 · A♠ (7 = arc-en-ciel à 7 couleurs) : l'As, un aviateur en tenue noire, traverse un immense arc-en-ciel à bord d'un biplan noir décoré de piques.
8 · 5♥ (8 = pieuvre à 8 tentacules) : un chiffre 5 rouge enlacé par une pieuvre géante et amicale, dont les ventouses sont des cœurs.
9 · 9♠ (9 = la cigogne et les 9 mois de grossesse) : une cigogne en vol porte dans son bec un baluchon d'où dépasse un bébé chiffre 9 noir, avec un lange décoré de piques.
10 · 2♠ (10 = bowling, 10 quilles) : un chiffre 2 noir lance une boule de bowling et renverse 10 quilles décorées de piques.
11 · Q♥ (11 = football, 11 joueurs) : la Dame de cœur, en robe rouge et couronne, marque un but spectaculaire avec un ballon couvert de cœurs.
12 · 3♦ (12 = l'horloge qui sonne les 12 coups de minuit) : un chiffre 3 orange se balance accroché au balancier d'une grande horloge de parquet qui indique minuit. Les chiffres du cadran sont remplacés par des losanges.
13 · Q♣ (13 = vendredi 13) : la Dame de trèfle, en robe verte, passe sous une échelle à côté d'un chat noir et d'un miroir brisé. Elle tient un trèfle porte-bonheur pour conjurer le sort.
```

## Prompt 2 : cartes 14 à 26

```
Tu vas générer 13 images pour une application d'apprentissage du Mnemonica (l'ordre de jeu mémorisé de Juan Tamariz). Chaque image associe une carte à jouer à sa position dans le jeu grâce à une scène mnémotechnique.

RÈGLES DE STYLE (identiques pour toutes les images) :
- Format carré 1:1. Illustration 3D cartoon, couleurs vives, éclairage doux, fond simple et épuré. Un seul sujet central, lisible même en petit format.
- Scène drôle, exagérée, facile à retenir.
- PERSONNAGE = valeur de la carte : de 2 à 10, c'est le chiffre lui-même transformé en personnage vivant (bras, jambes, grands yeux expressifs) ; As = un aviateur rétro avec casque en cuir et lunettes (« l'As du pilotage ») ; Valet = un jeune valet en livrée ; Dame = une dame en robe de reine ; Roi = un roi barbu avec une couronne.
- COULEUR = enseigne de la carte : Trèfle ♣ = personnage vert décoré de trèfles ; Cœur ♥ = rouge décoré de cœurs ; Pique ♠ = noir décoré de piques ; Carreau ♦ = orange décoré de losanges. Le symbole de l'enseigne doit aussi apparaître sur l'objet principal de la scène.
- SCÈNE = position de la carte (indiquée entre parenthèses). Elle doit être immédiatement reconnaissable.
- En bas de l'image, un petit bandeau blanc avec seulement le texte « position · carte » (exemple : « 14 · 8♥ »). Aucun autre texte, sauf si la description en demande un.

Génère les images une par une, dans l'ordre, une image par carte. Si tu ne peux en générer qu'une par réponse, passe à la suivante quand j'écris « suite ».

14 · 8♥ (14 = 14 juillet) : un chiffre 8 rouge, émerveillé, regarde des feux d'artifice en forme de cœurs exploser au-dessus de la tour Eiffel.
15 · 6♠ (15 = rugby, le XV de France) : un chiffre 6 noir en tenue de rugby plonge pour marquer un essai avec un ballon ovale gravé de piques.
16 · 5♠ (16 = télévision 16/9) : un chiffre 5 noir sort d'un écran de télévision très large, comme s'il en jaillissait. Des piques flottent sur l'écran.
17 · 9♥ (17 = le bac, obtenu vers 17 ans) : un chiffre 9 rouge en toge lance sa toque de diplômé en l'air en tenant un diplôme roulé, noué d'un ruban à cœurs.
18 · K♣ (18 = la majorité et le droit de vote) : le Roi de trèfle, en manteau vert, glisse solennellement un bulletin dans une urne de vote transparente décorée de trèfles.
19 · 2♦ (19 = golf, le « 19e trou ») : un chiffre 2 orange joue au golf. Le drapeau planté dans le trou est un grand losange orange.
20 · J♥ (20 = la note de 20/20) : le Valet de cœur, en livrée rouge, brandit fièrement une copie d'examen notée « 20/20 » en gros, entourée de cœurs.
21 · 3♠ (21 = le 21e siècle, le futur) : un chiffre 3 noir transformé en robot futuriste aux lumières néon, avec des antennes en forme de piques, dans une ville du futur.
22 · 8♠ (22 = « 22, v'là les flics ! ») : un chiffre 8 noir en uniforme de policier conduit une voiture de police dont le gyrophare a la forme d'un pique.
23 · 6♥ (23 = le numéro 23 du basket) : un chiffre 6 rouge fait un dunk spectaculaire, vêtu d'un maillot de basket rouge floqué du numéro 23 et décoré de cœurs.
24 · 10♣ (24 = or 24 carats) : un chiffre 10 vert empile une pyramide de lingots d'or brillants, chacun gravé d'un trèfle.
25 · 5♦ (25 = Noël, le 25 décembre) : un chiffre 5 orange décore un sapin de Noël avec des boules en forme de losanges, sous la neige.
26 · K♦ (26 = les 26 lettres de l'alphabet) : le Roi de carreau, en manteau orange, jongle avec des cubes en bois portant les lettres de l'alphabet. Des losanges sont peints sur les cubes.
```

## Prompt 3 : cartes 27 à 39

```
Tu vas générer 13 images pour une application d'apprentissage du Mnemonica (l'ordre de jeu mémorisé de Juan Tamariz). Chaque image associe une carte à jouer à sa position dans le jeu grâce à une scène mnémotechnique.

RÈGLES DE STYLE (identiques pour toutes les images) :
- Format carré 1:1. Illustration 3D cartoon, couleurs vives, éclairage doux, fond simple et épuré. Un seul sujet central, lisible même en petit format.
- Scène drôle, exagérée, facile à retenir.
- PERSONNAGE = valeur de la carte : de 2 à 10, c'est le chiffre lui-même transformé en personnage vivant (bras, jambes, grands yeux expressifs) ; As = un aviateur rétro avec casque en cuir et lunettes (« l'As du pilotage ») ; Valet = un jeune valet en livrée ; Dame = une dame en robe de reine ; Roi = un roi barbu avec une couronne.
- COULEUR = enseigne de la carte : Trèfle ♣ = personnage vert décoré de trèfles ; Cœur ♥ = rouge décoré de cœurs ; Pique ♠ = noir décoré de piques ; Carreau ♦ = orange décoré de losanges. Le symbole de l'enseigne doit aussi apparaître sur l'objet principal de la scène.
- SCÈNE = position de la carte (indiquée entre parenthèses). Elle doit être immédiatement reconnaissable.
- En bas de l'image, un petit bandeau blanc avec seulement le texte « position · carte » (exemple : « 27 · 2♣ »). Aucun autre texte, sauf si la description en demande un.

Génère les images une par une, dans l'ordre, une image par carte. Si tu ne peux en générer qu'une par réponse, passe à la suivante quand j'écris « suite ».

27 · 2♣ (27 = le « club des 27 » des rock stars) : un chiffre 2 vert en rock star déchaînée sur scène joue d'une guitare électrique en forme de trèfle.
28 · 3♥ (28 = la Lune et son cycle de 28 jours) : un chiffre 3 rouge en combinaison d'astronaute plante sur la Lune un drapeau orné d'un cœur, avec la Terre en arrière-plan.
29 · 8♦ (29 = le 29 février, année bissextile, le « saut ») : un chiffre 8 orange chevauche une grenouille géante en plein saut. La grenouille a des taches en forme de losanges.
30 · 5♣ (30 = le Pont du Gard, département 30) : un chiffre 5 vert marche en équilibre au sommet du Pont du Gard, l'aqueduc romain. Des trèfles poussent entre les pierres.
31 · K♠ (31 = Halloween, le 31 octobre) : le Roi de pique, en manteau noir, sculpte une énorme citrouille dont les yeux et la bouche sont découpés en forme de piques.
32 · J♦ (32 = les 32 dents) : le Valet de carreau, en blouse de dentiste orange, brosse avec une brosse à dents géante une immense mâchoire souriante de 32 dents étincelantes. Des losanges brillent sur les dents.
33 · 8♣ (33 = le disque 33 tours) : un chiffre 8 vert en DJ, casque sur les oreilles, mixe sur une platine. L'étiquette du vinyle porte un trèfle.
34 · 10♠ (34 = les joutes nautiques de Sète, dans l'Hérault) : un chiffre 10 noir, debout à l'arrière d'une barque, charge avec une longue lance, protégé par un bouclier en forme de pique.
35 · K♥ (35 = la pellicule photo 35 mm) : le Roi de cœur, en manteau rouge, prend une photo avec un vieil appareil photo argentique. L'éclair du flash a la forme d'un cœur.
36 · J♣ (36 = « voir 36 chandelles ») : le Valet de trèfle, en livrée verte, sonné après avoir pris une poêle sur la tête, voit tourner autour de sa tête une ronde de chandelles allumées décorées de trèfles.
37 · 7♠ (37 = la fièvre, 37,2 °C) : un chiffre 7 noir malade au lit, une bouillotte sur la tête et un thermomètre géant dans la bouche affichant « 37,2 ». Sa couverture est décorée de piques.
38 · 10♥ (38 = le téléphérique de montagne, Isère) : un chiffre 10 rouge, ravi, dans une cabine de téléphérique en forme de cœur suspendue au-dessus des Alpes enneigées.
39 · A♦ (39 = « Les 39 marches ») : l'As, un aviateur en tenue orange, gravit à bout de souffle un immense escalier en colimaçon. Chaque marche porte un losange.
```

## Prompt 4 : cartes 40 à 52

```
Tu vas générer 13 images pour une application d'apprentissage du Mnemonica (l'ordre de jeu mémorisé de Juan Tamariz). Chaque image associe une carte à jouer à sa position dans le jeu grâce à une scène mnémotechnique.

RÈGLES DE STYLE (identiques pour toutes les images) :
- Format carré 1:1. Illustration 3D cartoon, couleurs vives, éclairage doux, fond simple et épuré. Un seul sujet central, lisible même en petit format.
- Scène drôle, exagérée, facile à retenir.
- PERSONNAGE = valeur de la carte : de 2 à 10, c'est le chiffre lui-même transformé en personnage vivant (bras, jambes, grands yeux expressifs) ; As = un aviateur rétro avec casque en cuir et lunettes (« l'As du pilotage ») ; Valet = un jeune valet en livrée ; Dame = une dame en robe de reine ; Roi = un roi barbu avec une couronne.
- COULEUR = enseigne de la carte : Trèfle ♣ = personnage vert décoré de trèfles ; Cœur ♥ = rouge décoré de cœurs ; Pique ♠ = noir décoré de piques ; Carreau ♦ = orange décoré de losanges. Le symbole de l'enseigne doit aussi apparaître sur l'objet principal de la scène.
- SCÈNE = position de la carte (indiquée entre parenthèses). Elle doit être immédiatement reconnaissable.
- En bas de l'image, un petit bandeau blanc avec seulement le texte « position · carte » (exemple : « 40 · 4♠ »). Aucun autre texte, sauf si la description en demande un.

Génère les images une par une, dans l'ordre, une image par carte. Si tu ne peux en générer qu'une par réponse, passe à la suivante quand j'écris « suite ».

40 · 4♠ (40 = Ali Baba et les 40 voleurs) : un chiffre 4 noir, émerveillé, entre dans une grotte remplie de coffres au trésor débordant de pierres précieuses taillées en forme de piques.
41 · 7♥ (41 = le château de Chambord, Loir-et-Cher) : un chiffre 7 rouge pose en touriste devant le château de Chambord. Des drapeaux à cœur flottent sur les tours.
42 · 4♦ (42 = le marathon, 42 km) : un chiffre 4 orange franchit en sueur la ligne d'arrivée d'un marathon, avec un dossard « 42 km » et une médaille en forme de losange.
43 · A♣ (43 = le volcan, Haute-Loire) : l'As, un aviateur en tenue verte, survole en biplan un volcan en éruption dont la fumée dessine un trèfle.
44 · 9♣ (44 = l'éléphant mécanique géant de Nantes) : un chiffre 9 vert chevauche un éléphant mécanique géant en bois et en métal. Un trèfle est gravé sur le front de l'éléphant.
45 · J♠ (45 = le disque 45 tours) : le Valet de pique, en livrée noire, danse le rock devant un jukebox rétro lumineux. Des petits disques 45 tours et des piques volent autour de lui.
46 · Q♦ (46 = les 46 chromosomes, l'ADN) : la Dame de carreau, en robe orange, grimpe comme à une échelle sur une immense double hélice d'ADN dont les barreaux sont des losanges.
47 · 7♣ (47 = les pruneaux d'Agen, Lot-et-Garonne) : un chiffre 7 vert, les joues pleines, se goinfre de pruneaux dans un grand panier en osier décoré de trèfles.
48 · Q♠ (48 = 48 heures) : la Dame de pique, en robe noire, porte un sablier géant. Le sable qui s'écoule forme de petits piques.
49 · 10♦ (49 = le « 49.3 ») : un chiffre 10 orange fait un discours enflammé à la tribune de l'hémicycle de l'Assemblée nationale. Le pupitre est orné d'un losange.
50 · 6♣ (50 = « fifty-fifty », pile ou face) : un chiffre 6 vert lance en l'air une pièce de monnaie géante. Sur la face visible, un trèfle.
51 · A♥ (51 = le champagne, Marne) : l'As, un aviateur en tenue rouge, sabre une bouteille de champagne. Les bulles qui jaillissent ont la forme de cœurs.
52 · 9♦ (52 = les 52 cartes du jeu) : un chiffre 9 orange en magicien, cape et baguette, fait jaillir de son chapeau haut-de-forme une gerbe de cartes à jouer. Des losanges scintillent autour.
```
