# REDLINE '99

Un jeu de voitures, de rallye et de mécanique dans une vallée suisse imaginaire, en octobre 2001. Gratuit, en français, en cours de développement.
Ce dépôt ne contient que **les versions jouables**, pas le code du jeu.

**[Le site du jeu](https://skizeup.github.io/redline-99-builds/)** : la carte du Val, les voitures et cinq annonces de Radio Arvel.

![Départ d'une spéciale de rallye sous la pluie](images/rallye.jpg)

## Télécharger

👉 **[REDLINE99-Windows.zip](../../releases/latest/download/REDLINE99-Windows.zip)** (579 Mo, **V0.19.5**)

1. Clic droit sur le ZIP › **Extraire tout**.
2. Lancer l'exe du dossier. Rien à installer.
3. Si Windows affiche « Windows a protégé votre ordinateur » (le jeu n'est pas signé) : **Informations complémentaires › Exécuter quand même**.

**Nouveau** : menus refaits, championnats, atelier en 3D, vrais rétroviseurs, pièces qui se détachent. Ta partie de la V0.19.4.1 continue.

**Versions de secours**, au cas où : la [V0.19.4.1](../../releases/tag/v0.19.4.1), celle du playtest, puis la [V0.18.5.1](../../releases/tag/v0.18.5.1) et la [V0.18.0](../../releases/tag/v0.18.0). [Toutes les versions](../../releases).

**Pour les curieux**, une préversion à part : la [V0.21.1 « Les histoires du Val »](../../releases/tag/v0.21.1). Des habitants avec du caractère, une vache têtue, neuf défis absurdes, une soirée à plusieurs sur le même PC, une nouvelle radio, et vos amis dans le jeu grâce à de simples fichiers texte. Nouveau dans cette version : quatorze morceaux dans l'esprit de 1999 et une station de nuit. Elle contient aussi le 4x4 et Romane, de l'aperçu [V0.20.1](../../releases/tag/v0.20.1). Elle travaille sur une copie de ta partie : tu peux garder la V0.19.5 à côté.

Windows 64 bits, avec une carte graphique compatible Vulkan ou DirectX 12. Si ça rame : **Paramètres › Image**, baisser la qualité.

## Par où commencer

- **Test Drive** : tout est ouvert, pour essayer les voitures et drifter tout de suite.
- **Nouvelle carrière** : 1’500 francs, une vieille voiture et un garage presque vide. Rallye, drift, livraisons, dépannage : c'est toi qui choisis. Le classeur sur la table de la cuisine dit quoi faire.
- **Rallye** : seulement les rallyes, avec la voiture, la météo et le niveau que tu veux. En **championnat**, une seule voiture à garder en état de manche en manche.
- **Free Roam** : la vallée librement, avec les voitures débloquées en carrière. Option **Jour de rallye** : public et concurrents au bord de la spéciale.
- **Créations** (menu principal ou Échap) : dessine la livrée de ta voiture, trace un parcours, écoute ta musique dans l'autoradio, échange tes fichiers `.r99` avec des amis.
- **Le tunnel de la Cluse est ouvert** : derrière, le village de Pont, le barrage, le lac et le col de Valombre. Carte avec M.
- **Défis et clubs** (menu Échap) : drift, slalom, freinage, 400 mètres…

![Une livrée dessinée dans le jeu](images/livree.jpg)

![Drift sur le terrain d'essai](images/drift.jpg)

![Le garage, avec le pont élévateur](images/garage.jpg)

![Rassemblement du vendredi soir](images/rassemblement.jpg)

## Commandes

La boîte est manuelle. Pour qu'elle passe les vitesses toute seule : **Paramètres › Conduite › Boîte automatique** (marche arrière : rapport −, à l'arrêt).

| Action | Clavier AZERTY (QWERTZ) | Manette Xbox |
|---|---|---|
| Gaz / frein | Z / S (W / S) ou flèches | RT / LT |
| Direction | Q / D (A / D) ou flèches | Stick gauche |
| Rapport + / − | E / A (E / Q) | RB / LB |
| Frein à main | Espace | A |
| Démarrer le moteur | I | Start |
| Caméra | C | Y |
| Remettre la voiture sur ses roues | R | Back |
| Mode photo | F4 | |
| Replay | F10 | |
| Notes du copilote | Tab | |
| Tableau de bord | souris, ou `,` et `.` | |
| Mes parcours : éditer, poser une porte, partir | F11, 7, 8 | |
| Menu | Échap | |

Toutes les touches se changent dans **Paramètres › Commandes**.

## Sauvegardes

Ta partie est dans `%APPDATA%\REDLINE99-V019`. Celle d'une version plus ancienne est reprise toute seule au premier lancement, et l'originale n'est pas touchée. Des copies de secours datées sont gardées dans `%APPDATA%\REDLINE99-backups`.

## Crédits

Modèles, sons, musiques et moteur Godot : [`CREDITS.txt`](CREDITS.txt).
