# Heure Bleue – application de programme de festival

Application web mobile-first pour consulter le programme (12 artistes, 3 scènes, 2 jours) et préparer son parcours.
Stack : React (Vite), HTML, CSS maison. Aucune bibliothèque de composants, aucun backend : les données sont dans `src/data.js`.

## Lancer le projet

```bash
npm install
npm run dev
```

## Fonctionnalités

- Choix de la journée (Samedi / Dimanche)
- Programme groupé par plages horaires, avec scène, style et horaires
- Ajout / retrait d'un concert, état visible, vue « Mon parcours » avec compteur
- Repérage des scènes par couleur et des concerts simultanés par un bloc commun

## Identité

« Heure Bleue » évoque le moment du crépuscule où commence le festival : bleu nuit profond, soleil jaune pour tout ce qui est actif ou sélectionné, et une couleur par scène (Atlas orange, Écho violet, Rivage turquoise). Titres en Bricolage Grotesque, texte en DM Sans.

## Cinq choix de conception

### 1. Loi de Fitts – boutons larges, dans la zone du pouce
**Éléments :** le bouton rond + / ✓ (56 px) de chaque carte, le sélecteur de journée (52 px de haut, deux moitiés de la largeur) et la barre d'onglets fixée en bas (64 px).
**Bénéfice :** les festivaliers utilisent l'application d'une main, en marchant, dans la foule. Des cibles grandes et placées à droite et en bas de l'écran réduisent les erreurs de tap et le temps pour ajouter un concert.

### 2. Loi de Hick – peu de choix à la fois
**Éléments :** le programme n'affiche qu'une journée (6 concerts) à la fois, et l'application n'a que deux destinations (« Programme », « Mon parcours »). Chaque carte propose une seule action.
**Bénéfice :** moins d'options visibles, donc une décision plus rapide : on sait toujours quoi faire, sans filtres ni menus à parcourir.

### 3. Loi de Miller – informations découpées en petits groupes
**Éléments :** les 6 concerts d'une journée sont répartis en 3 plages horaires (15h–16h30, 17h–18h30, 19h–21h) de 2 concerts chacune, et chaque carte se limite à l'heure, l'artiste, le style et la scène.
**Bénéfice :** l'œil et la mémoire traitent trois blocs de deux éléments au lieu d'une liste de douze, ce qui permet de se repérer vite et de retenir le programme de sa journée.

### 4. Gestalt – proximité, région commune et similarité
**Éléments :** (a) les concerts simultanés sont réunis dans un bloc teinté commun intitulé « En même temps » (région commune et proximité) ; (b) chaque scène a une couleur appliquée de manière identique sur la bordure de la carte et sur la pastille de scène, avec une légende en haut (similarité) ; (c) une carte sélectionnée change de fond (jaune) et de bouton (✓).
**Bénéfice :** on repère d'un coup d'œil quels concerts se chevauchent et sur quelle scène ils ont lieu, sans calcul automatique de conflit, et on voit tout de suite ce qu'on a retenu.

### 5. Loi de Jakob – conventions déjà connues
**Éléments :** barre d'onglets en bas (comme dans la plupart des applications mobiles), contrôle segmenté pour la journée, bouton + qui devient ✓ pour ajouter, pastille avec compteur sur « Mon parcours », message d'état vide avec bouton d'action.
**Bénéfice :** les utilisateurs retrouvent des repères déjà vus ailleurs : aucune explication ni apprentissage n'est nécessaire, même pour un usage ponctuel pendant le festival.

## Accessibilité

Le choix de la journée est annoncé comme un groupe de boutons (`role="group"`) dont l'état est exposé avec `aria-pressed`. Les boutons d'action sont étiquetés, le focus clavier est visible et la couleur est accompagnée d'un libellé (nom de la scène, « Dans mon parcours »). Le contraste de la couleur de Rivage est renforcé pour faciliter la lecture. Les transitions sont désactivées si `prefers-reduced-motion` est activé.

## Structure

```
src/data.js     données du festival
src/App.jsx     composants et interactions
src/styles.css  styles mobile-first
```
