# À compléter avant la mise en ligne

Dans les pages HTML, tous les éléments à remplacer sont **surlignés en jaune**.

## Dans les 3 fichiers HTML (et le fichier texte)
1. **Nom du jeu / de l'édition** : `[NOM DU JEU / DE L'ÉDITION]` (EN : `[DECK / EDITION NAME]`, ES : `[NOMBRE DE LA BARAJA / EDICIÓN]`).
2. **Dates** : `[DATE DE DÉBUT]` et `[DATE DE FIN]`.
3. **Bonus** : `[BONUS — ...]` (le texte long) et `[BONUS]` (le texte court, dans « Pourquoi maintenant »).
   Si c'est une vidéo : en français pour FR, « in English » / « en inglés » pour EN et ES (c'est déjà prévu dans le texte d'exemple).
4. **Caractéristiques techniques** : `[PAPIER]`, `[FINITION]`, `[AUTRES CARACTÉRISTIQUES]` (supprime la ligne si inutile).
5. **Photos des 6 anciennes versions (facultatif)** : chaque tuile « Signature Deck v1 … v6 » est dessinée en CSS. Pour y mettre une photo, ajoute `style="background:url('URL') center/cover"` sur la tuile (un commentaire le rappelle au-dessus de chacune).
6. **Photo du pack** : dans la tuile `sig-photo-tile`, remplace le texte jaune par `<img src="URL_DE_LA_PHOTO" alt="Pack Édition 1">` et ajoute `style="border:0"` sur la tuile (format conseillé 1080 × 1080 px).
7. **Lien de contact** : remplace `#LIEN-CONTACT` (EN `#CONTACT-LINK`, ES `#ENLACE-CONTACTO`).
8. **Bouton d'achat** : remplace `#LIEN-ACHAT` (EN `#BUY-LINK`, ES `#ENLACE-COMPRA`).
9. **Liste d'attente** : remplace `#LIEN-LISTE-ATTENTE` (EN `#WAITING-LIST-LINK`, ES `#ENLACE-LISTA-ESPERA`).
10. **Compteur de places** : dans `<strong>45 <small>/ 45</small></strong>`, modifie seulement le premier 45.

## Collage dans Odoo
- Copie tout ce qui est entre `DÉBUT DU BLOC À COLLER DANS ODOO` et `FIN DU BLOC…`, puis colle-le dans un bloc « HTML / Code intégré ».
- Le style est inclus dans le bloc. Aucun JavaScript : la FAQ s'ouvre avec des balises `<details>` natives.
- **Animations** : elles sont en CSS pur (aucun script). Elles fonctionnent sur Chrome, Edge, Safari récent, et sur la plupart des téléphones. Sur Firefox, ou si le visiteur a désactivé les animations, la page s'affiche directement assemblée, sans rien perdre.
- Si, une fois collée dans Odoo, la scène du haut laisse un grand espace vide en défilant, ajoute la classe `sig-noanim` sur `<div class="sig-page">` : les animations sont alors coupées et la page reste propre.
- Si ta version d'Odoo supprime la balise `<style>`, colle le contenu de cette balise dans la feuille de style personnalisée du site (toutes les classes commencent par `sig-`).

## Points à vérifier (je les ai déduits, confirme-les)
- **2 packs** : j'ai écrit que pour garder tes 2 numéros, tu commandes 2 packs pendant tes 3 jours de priorité.
- **Prévenu par e-mail** : j'ai écrit « par e-mail, à l'adresse de la commande, à l'ouverture des 3 jours de priorité ».
- **Les 5 packs hors vente** : la page ne dit pas quels numéros ils portent. Si tu gardes le N° 01, par exemple, les premiers acheteurs n'auront pas le 01 : le texte reste juste (« les plus petits numéros »), mais ce serait bien de le préciser.
- **Rétractation** : une ligne renvoie au droit de rétractation légal de 14 jours et à tes CGV, sans rien changer à ce droit.
