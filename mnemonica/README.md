# Mnemonica — apprendre l'ordre de Tamariz en images

Web app mobile (installable sur l'écran d'accueil, fonctionne hors-ligne).

- **Galerie** : les 52 images, avec la carte, la position et l'explication.
- **Entraînement** : on te montre la carte → tu donnes la position (l'aide affiche l'image),
  ou on te donne la position → tu retrouves la carte (l'aide affiche l'image avec le personnage flouté).
- **Apprentissage du jour** : 13 images qui défilent façon « stories », puis un mini-test.

## Ajouter les images

Déposer les fichiers dans `images/` sous la forme `01.jpg` … `52.jpg`.
Le bandeau texte en bas des images générées est masqué automatiquement (recadrage de 10 %).
Tant qu'une image manque, l'app affiche une carte de remplacement.

Si le personnage n'est pas au centre d'une image, régler la zone floutée dans `data.js`
avec `blur: { x, y, rx, ry }` (en % de l'image).

Les données (ordre, scènes, descriptions) sont dans `data.js`.
