# Rôles disponibles - Décembre 2026 :
#Documentation

> [!WARNING]
> Il s'agit d'une ébauche n'ayant pas encore été approuvé par l'équipe. Une version finale est prévue pour Janvier 2027.

Une description détaillée est fournie pour chaque rôle bénévole, servez-vous du menu deroulant en haut à droite pour vous rendre directement à la section adaptée.

## Développeur :

Dans ce projet nous nous servons principalement de 2 fichiers : index.html (qui affiche la page de la série) et README.md (qui sert de notes internes aux autres utilisateurs et traducteurs).

Description fournie par Aslaue
Voici un exemple du contenu présent dans le fichier episodeshd.js (extrait de The_day_we_met_VF/episodeshd.js), utilisé pour organiser les épisodes affichés sur la série concernée
```
{
    value: '02-29.png',
    text: "Page 29",
    description: 'The day we met chaptre 2 Page 29',
    preview: 'preview/chap02/02-029 preview.png',
    url: ['02-29.png'],
    multi: false
    },
```
C'est la ligne  `value: '02-29.png',` qui détermine le numéro avec la vignette et avec cette configuration qui commence par '02', ça affichait 02 au dessus des vignettes.
Mais après avoir changé cette première ligne en `value: '29', `, ça affiche correctement le numéro 29 avec la vignette

**url :**
Il est possible de mettre plusieurs fichiers dans cette valeur si les dimensions d'un épisode ne permet pas d'être convertis en .webp. Les dimensions maximum d'une image webp sont 16,383 × 16,383 pixels

## Traducteur :

<!--Chaque fichier doit être publié au format .webp pour que la page soit la plus rapide à charger, y compris les préviex (miniatures des épisodes dans le menu)-->

### Commandes Linux indispensables
- `convert [input.png] [output.webp]` [image manipulation and format conversion](https://linuxcommandlibrary.com/man/convert)

Les images qui ne sont pas au format .webp doivent être converties. Cette commande permet de traduire toutes les images .png en .webp se trouvant dans un même dossier.

- ` for file in *.webp; do mv "$file" "`**preview_**`$file"; done; ` [Add a prefix](https://gist.github.com/aprossi/8880b59c3f52a6ad5ff43b8696f24717#add-a-prefix)

- 
Cette commande permet d'ajouter << **preview_** >> devant le nom de chaque fichier .webp présent dans un dossier.

### Outils :
- [GIMP](https://gimp.org)

## Modérateur/Administrateur :

## Community Manager :
Le rôle du Community Manager consiste à publier des posts sur différentes plateformes lorsqu'un nouvel épisode est publié sur le site.
### Outils :
- [PostyBirb](https://www.postybirb.com/)
- Discord
- Telegram
