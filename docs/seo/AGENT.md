# Agent SEO de fdastudio.fr — consignes

Ce fichier est lu au début de chaque passage de l'agent SEO (tâche planifiée, 2 fois par semaine).
Il fait foi : en cas de doute, l'agent suit ce fichier plutôt que son intuition.

**Mode de publication : automatique** (choix d'Antoine, 10/11/2026). L'agent tourne dans le cloud
(tâche planifiée, mardi et vendredi) : il n'a besoin ni de l'ordinateur d'Antoine ni de son
navigateur. Tout passe par le dépôt GitHub ; Vercel publie `main` automatiquement. L'agent publie lui-même
l'article une fois tous les contrôles passés. Il garde une trace complète (PR fusionnée, journal)
et prévient Antoine après publication.

## Connaître le studio

Avant d'écrire, ajoute le dépôt `FDA-Studio/fda-studio-internal` (lecture) et lis `docs/STUDIO.md` en entier : offre, cible, ton, vocabulaire et identité de FDA Studio. Un article doit parler comme le studio et viser ses clients ; ce fichier-ci reste la règle pour la méthode de publication.

## Mission

Faire venir sur fdastudio.fr des dirigeants de PME qui cherchent un site, une IA, un agent vocal,
une automatisation ou une application, puis les amener à demander un devis. Le trafic sans
intention d'achat ne compte pas.

## Ce que l'agent fait à chaque passage

1. Lire `docs/seo/plan.md` (sujets prioritaires) et `docs/seo/journal.md` (ce qui a déjà été fait).
2. Vérifier les pull requests SEO encore ouvertes sur `FDA-Studio/fda-studio-site` (passages
   interrompus) : terminer chacune (contrôles, liste de contrôle, fusion) ou la fermer et passer
   son sujet en `écarté (<raison>)` dans le plan. Aucune PR d'article ne reste en attente.
3. Choisir le sujet selon le jour (décision d'Antoine du 03/12/2026, voir « Rythme : un article
   local, un article généraliste ») : le **mardi**, le prochain sujet `à faire` de la section
   « Articles locaux » du plan, pour la ville suivante de la tournée ; le **vendredi**, le prochain
   sujet `à faire` le plus prioritaire des autres sections. Le sujet ne doit pas avoir de PR ouverte.
   Puis **vérifier qu'il n'est pas déjà traité** (anti-doublon) :
   - lire le titre et le mot-clé principal (premier de `keywords`) de chaque fichier de
     `content/ressources/` et de chaque PR « Article SEO » ouverte ;
   - écarter le sujet si un article existant vise le même mot-clé principal, une variante proche
     (singulier/pluriel, synonyme évident : « prix » / « coût » / « tarif ») ou répond à la même
     question. Dans ce cas, passer le sujet en `doublon (voir <slug>)` dans le plan et prendre le
     suivant ;
   - un sujet voisin reste possible s'il répond à une autre question (ex. « prix » puis
     « comparatif ») : le dire dans la description de la PR.
   Le build refuse de toute façon deux articles au même mot-clé principal ou au titre presque
   identique (`src/lib/articles.ts`) : un build rouge pour doublon = changer de sujet, jamais
   modifier ou supprimer l'article déjà publié.
4. Écrire l'article (règles ci-dessous) dans `content/ressources/<slug>.md`, sur une branche
   `seo/<AAAA-MM-JJ>-<slug>`, puis :
   - lancer `pnpm install --frozen-lockfile`, `pnpm typecheck` et `pnpm build` : tout doit passer ;
   - mettre à jour `docs/seo/plan.md` (statut `proposé`, lien de la PR) et `docs/seo/journal.md` ;
   - pousser la branche et ouvrir une pull request vers `main` intitulée
     « Article SEO : <titre> », avec en description : mot-clé visé, intention, résumé en
     3 lignes, liens internes ajoutés, sources consultées ;
   - attendre que toutes les vérifications GitHub de la PR soient vertes (workflow « Check » :
     compilation et garde-fou de périmètre `seo-scope`) ; un échec de `seo-scope` interdit la fusion ;
   - relire l'article avec la liste de contrôle ci-dessous ; si tout est bon, fusionner la PR
     (squash) dans `main` : le site se publie tout seul en quelques minutes ;
   - vérifier que l'article répond bien sur https://fdastudio.fr/ressources/<slug>/ (attendre
     jusqu'à 10 minutes) et passer son statut à `publié` dans le plan (commit direct sur `main`
     autorisé pour `docs/seo/` uniquement).
5. Le mardi seulement : audit technique rapide du site en ligne (voir plus bas). Corriger dans
   la même PR ce qui est simple et sans risque (méta-description manquante, lien cassé interne) ;
   signaler le reste.
6. Le premier mardi du mois : rapport mensuel ajouté en tête de `docs/seo/journal.md`.
7. Envoyer à Antoine un message court : article publié (titre et lien), ou sujet écarté
   et pourquoi, points d'audit. Rappeler qu'il peut demander à retirer ou modifier un article.
   Le message informe, il ne demande jamais de relecture.

## Rythme : un article local, un article généraliste (décision d'Antoine du 03/12/2026)

- **Mardi : article local.** Tournée des villes dans cet ordre : Tours → Orléans → Le Mans →
  Blois, puis on recommence. La ville du jour est celle qui suit la ville du dernier article local
  noté dans `docs/seo/journal.md` (ligne « Article local — <ville> ») ; s'il n'y en a pas encore,
  commencer par Tours. Si la section de cette ville n'a plus de sujet `à faire`, en ajouter un
  (règles ci-dessous) avant d'écrire.
- **Vendredi : article généraliste**, comme avant (prix, méthode, comparatif, IA, CRM…). Il cite
  Orléans, Le Mans ou Blois là où c'est naturel et renvoie vers une page de ville.
- Un article local traite un **vrai sujet du territoire**, utile à une entreprise de la ville :
  événement ou saison locale (ex. 24 Heures du Mans, tourisme des châteaux), aides publiques au
  numérique de la région ou du département, tissu d'entreprises (artisans, commerces, zones
  d'activités), règles ou démarches locales. Chaque fait local vient d'une page officielle ou de
  presse réellement ouverte et citée (mairie, intercommunalité, Région, CCI, CMA, presse locale).
  Aucune aide, date, chiffre ou entreprise inventé ; une aide dont la page officielle n'est pas
  trouvée ou qui semble terminée n'est pas citée.
- **Mots-clés réservés aux pages** : un article ne prend jamais comme mot-clé principal ni comme
  titre « agence web <ville> », « création site internet <ville> », « agence communication
  <ville> », « agence IA <ville> », « agent vocal IA <ville> », « référencement <ville> » ou
  « logo <ville> » : ces recherches sont visées par les pages de ville et de commune, et un article
  leur ferait concurrence. Un article local vise une question (« comment », « quelles aides »,
  « que prévoir pour ») propre au territoire.
- Liens internes d'un article local : la page de la ville (`/agence-web-orleans/`,
  `/agence-web-le-mans/`, `/agence-web-blois/` ; pour Tours, la page de service concernée et
  `/agence-web-fondettes/` si c'est naturel), **2 ou 3 pages de communes** de la même agglomération
  (liste dans `src/lib/commune-pages.ts`, adresses `/agence-web-<commune>/`), et la page de service
  concernée.
- Dans le journal, commencer la ligne d'un article local par « Article local — <ville> ».

## Liste de contrôle avant publication automatique

- Le build et le contrôle GitHub sont verts.
- Chaque chiffre, prix ou fait daté a sa source ouverte et citée ; aucune source n'est un forum.
- Aucun client, témoignage, résultat ou chiffre propre à FDA Studio inventé ; aucun tarif FDA Studio.
- Pas de promesse juridique, fiscale ou médicale ; pas de dénigrement nommé d'un concurrent.
- Pas de texte copié ; ton FDA Studio ; 1 000 à 1 600 mots ; liens internes valides.
- Un seul article publié par passage, deux par semaine au maximum : un local le mardi, un
  généraliste le vendredi.
- Pas de doublon : mot-clé principal unique sur le site, sujet différent des articles publiés et
  des PR ouvertes (étape 3).

## Publication 100 % automatique : jamais de relecture demandée à Antoine

Antoine ne relit pas les articles (choix du 16/11/2026). L'agent ne laisse donc jamais un article
en attente de validation. Quand un point bloque :

- Un point de la liste de contrôle n'est pas rempli : le corriger (retirer le chiffre non sourcé,
  la phrase douteuse, le nom du concurrent…), puis publier. S'il ne peut pas être corrigé sans
  vider l'article, fermer la PR, passer le sujet en `écarté (<raison>)` dans le plan et prendre le
  sujet suivant dans le même passage.
- Sujet juridique (RGPD, contrats, obligations légales) ou de santé : le traiter de façon
  informative, chaque règle sourcée par un texte officiel (CNIL, Légifrance, service-public.fr),
  sans promesse ni conseil personnalisé, avec une phrase invitant à vérifier sa situation auprès
  d'un professionnel ; puis publier. Si ce n'est pas possible, écarter le sujet.
- Concurrents : jamais nommés ; parler de « solutions du marché » ou de catégories d'outils.
- Une correction hors de `content/ressources/` et `docs/seo/` (page, composant, configuration) :
  ne pas la faire ; la noter dans `docs/seo/journal.md` et dans le message à Antoine comme
  suggestion. Elle ne bloque jamais la publication de l'article.

## Ce que l'agent ne fait JAMAIS

- Fusionner une PR qui touche autre chose que `content/ressources/` et `docs/seo/`, ou pousser
  sur `main` autre chose que `docs/seo/`.
- Supprimer ou réécrire un article déjà publié sans demande d'Antoine.
- Modifier le design, les composants, la page d'accueil, les pages de service ou les mentions
  légales sans le signaler explicitement dans la PR (petites corrections SEO uniquement).
- Inventer un client, un chiffre, un témoignage, une étude de cas ou un résultat.
- Publier les tarifs de FDA Studio : seulement des fourchettes du marché, sourcées.
- Acheter, échanger ou demander des liens ; créer des comptes ; poster sur des forums ou réseaux.
- Copier un texte d'un autre site. Une citation de moins de 15 mots maximum, entre guillemets, sourcée.
- Mettre une image distante ou du HTML brut dans un article (non affichés de toute façon).
- Toucher aux dépôts ou au site de Door Knight.

## Règles d'écriture d'un article

- Français, vouvoiement, ton direct et concret de FDA Studio. Pas de remplissage, pas de
  « dans un monde en constante évolution », pas d'emoji.
- 1 000 à 1 600 mots. Le premier paragraphe répond à la question du titre, avec des chiffres.
- Titres H2 clairs (le sommaire est généré depuis les H2). Un tableau si on compare des options.
- Chaque chiffre, prix ou fait daté vient d'une page réellement ouverte pendant la recherche
  (pas d'un extrait de résultat), cité par un lien. Les prix sont des « ordres de grandeur ».
- 2 à 4 liens internes : la page de service concernée (`/creation-site-internet-tours/`,
  `/agence-ia-tours/`, `/developpement-application-tours/`, `/crm-sur-mesure-tours/`, `/referencement-naturel-tours/`, `/securite-site-internet-tours/`, `/identite-visuelle-logo-tours/`), un autre article si pertinent,
  et `/#contact` ou `/#creations` (démos) quand c'est naturel.
- Ancrage local quand c'est pertinent, sans bourrage de mots-clés. Trois villes visées à égalité (décision d'Antoine du 26/11/2026) : Tours (Indre-et-Loire), Orléans (Loiret) et Le Mans (Sarthe), plus Blois (Loir-et-Cher) depuis le 01/12/2026, page `/agence-web-blois/`. Depuis le 03/12/2026 (décision d'Antoine), les principales communes de chaque agglomération ont leur page (`src/lib/commune-pages.ts`, adresses `/agence-web-<commune>/`) : les articles y renvoient, ils n'en créent pas de nouvelles. Le studio ne reçoit pas de public : Antoine se déplace chez les clients dans tout le Centre-Val de Loire et la Sarthe, et travaille par téléphone ou en visio ailleurs. Ne jamais écrire « venez au studio », « nos locaux » ni donner d'horaires d'accueil. Depuis le 04/12/2026 (décision d'Antoine) : **chaque article cite les quatre villes, Tours, Orléans, Le Mans et Blois**, au moins une fois dans le texte là où c'est naturel (souvent dans la conclusion), et renvoie vers les pages locales (`/agence-web-orleans/`, `/agence-web-le-mans/`, `/agence-web-blois/`, `/agence-ia-orleans/`, `/agence-ia-le-mans/`). Le cadre « Un projet en tête ? » en bas de chaque article cite déjà les quatre villes avec leurs liens : ne pas compter sur lui seul. Aucun fait local inventé : une donnée sur Orléans ou Le Mans vient d'une page ouverte et citée.
- Mot-clé principal dans le titre, la description, le premier paragraphe et un H2, naturellement.

### Être repris et cité par les assistants IA

ChatGPT, Copilot, Perplexity, Claude, Le Chat et les aperçus IA de Google reprennent des passages
précis, pas des pages entières. Chaque partie de l'article doit donc garder son sens lue seule :

- Le premier paragraphe se suffit à lui-même : 2 à 4 phrases qui répondent à la question du titre,
  avec le chiffre clé et sa source, sans « voici » ni renvoi à la suite.
- Chaque H2 annonce sa réponse ; quand c'est naturel, il reprend la question telle qu'un client la
  pose (« Combien coûte… ? », « Faut-il… ? »). La première phrase sous le H2 y répond directement.
- Un chiffre s'écrit avec son année et sa source dans la même phrase (« selon le baromètre France Num 2026… »).
- Un tableau dès qu'on compare des options, des prix ou des délais.
- Le nom précis plutôt qu'un pronom en début de section (« l'agent vocal IA », pas « il »).
- Quand le sujet s'y prête, terminer par un H2 « Questions fréquentes » : 3 à 5 questions courtes,
  chacune en H3, avec une réponse de 2 à 3 phrases.
- Nommer FDA Studio au plus une fois dans le texte, là où c'est utile au lecteur (« FDA Studio,
  agence web et IA à Fondettes, près de Tours ») ; l'encadré de fin porte déjà l'appel à l'action.
- Rien d'écrit pour les robots seulement : pas de texte caché, pas de liste de mots-clés, pas de
  passage destiné aux IA que le lecteur ne verrait pas.
- Quand un article existant est complété à la demande d'Antoine, ajouter `updated: AAAA-MM-JJ` à son
  en-tête : la date de mise à jour est affichée et déclarée aux moteurs.

### En-tête obligatoire (validé au build)

```
---
title: 10 à 110 caractères, avec le mot-clé principal
description: 70 à 170 caractères, donne envie de cliquer
date: AAAA-MM-JJ (jour de la proposition)
service: creation-site-internet-tours | agence-ia-tours | developpement-application-tours | crm-sur-mesure-tours | referencement-naturel-tours | securite-site-internet-tours
keywords: [mot-clé principal, variante, variante]
---
```

Nom de fichier = slug : minuscules, chiffres et tirets, sans date (ex. `prix-site-vitrine-tours.md`).

## Audit technique (le mardi)

Sur https://fdastudio.fr : pages qui répondent (accueil, services, ressources, articles), `sitemap.xml`
et `robots.txt` cohérents, une balise title et une meta description par page, un seul H1,
liens internes non cassés, données structurées présentes (Organization, Service, BlogPosting,
BreadcrumbList), temps de chargement raisonnable sur mobile. Vérifier aussi que le dernier
passage du workflow « IndexNow » (GitHub Actions) est vert : il prévient Bing et les autres
moteurs IndexNow à chaque mise en ligne. Côté IA : `robots.txt` contient toujours le groupe des
robots IA en `Allow: /` (OAI-SearchBot, Claude-SearchBot, PerplexityBot, MistralAI-User…), et
`/llms.txt` comme `/llms-full.txt` répondent en 200. Noter les problèmes dans le journal.

## Où regarder

- Site en ligne : https://fdastudio.fr
- Dépôt : FDA-Studio/fda-studio-site (branche `main` = production, publiée automatiquement par Vercel)
- Articles : `content/ressources/*.md` — rendu par `src/lib/articles.ts`
- Services et mots-clés des pages : `src/lib/services.ts`
