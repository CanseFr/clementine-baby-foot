<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```
---

# 🚀 Lancer le projet en local (développement)

## 1️⃣ Cloner le repository

```bash
git clone <url-du-repo>
cd <nom-du-projet>
```

---

## 2️⃣ Installer les dépendances

```bash
npm install
```

(Génère automatiquement le **client Prisma**)

---

## 3️⃣ Configurer les variables d’environnement

Créer un fichier `.env` à la racine du projet.

```env
DATABASE_URL="mysql://root:Rootoorn@localhost:3306/king-of-bar"
DATABASE_USER="root"
DATABASE_PASSWORD="Rootoorn"
DATABASE_NAME="king-of-bar"
DATABASE_HOST="localhost"
DATABASE_PORT=3306
PORT=3000
RUN_SEED=false
```

---

## 4️⃣ Appliquer les migrations de la base de données

Appliquer migrations :

```bash
npx prisma migrate deploy
```

---

## 5️⃣ Seed la base

```bash
npx tsx prisma/seed.ts
```

Création :

* administrateur
* tournois
* équipes
* joueurs
* matchs

Compte admin :

```
email: admin@kingofbar.com
password: admin123
```

---

## 6️⃣ Lancer le serveur en mode dév

```bash
npm run start:dev
```
```
http://localhost:3000
```

## 7️⃣ Lancer le client en mode développement

### Installer les dépendances

```bash
cd ui
npm install
```

### Depuis la racine du projet

```bash
npm run start:ui
```

### Depuis le dossier client

```bash
cd ui
npm run dev
```

Navigateur:
```
http://localhost:5173
```
---

### Réinitialiser complètement la base

```bash
npx prisma migrate reset
```

---

## ⚡ Setup rapide

```bash
npm install
npx prisma migrate deploy
npx tsx prisma/seed.ts
npm run start:dev
```


## Docker

Créer un fichier `.env.docker` à la racine du projet.

```env
DATABASE_URL=mysql://root:Rootoorn@mysql:3306/king-of-bar
DATABASE_USER=root
DATABASE_PASSWORD=Rootoorn
DATABASE_NAME=king-of-bar
DATABASE_HOST=mysql
DATABASE_PORT=3306
PORT=3000
RUN_SEED=true
```

Start the application and database:

```bash
docker compose up --build
````

### Backend

[http://localhost:3000](http://localhost:3000)

### Swagger

[http://localhost:3000/api](http://localhost:3000/api)


# FEEDBACK 

Pour résumer, j'avais un objectif de deux heures pour créer un backend et un frontend de gestion de tournois de baby-foot. Même si je n’ai pas tout achevé, j’ai rencontré quelques difficultés qui m’ont fait perdre du temps. Comme je découvrais Vue.js en même temps, j’ai mis en place des éléments simples tout en me référant à la documentation. J’ai également utilisé l’IA pour générer des données variées. Évidemment, en deux heures, il est difficile d’appliquer toutes les bonnes pratiques ou d’optimiser la base de données. Mon but était de montrer ce que je pouvais faire en ce temps limité, mais je suis convaincu qu’avec une journée, j’aurais pu produire quelque chose de bien plus abouti. Enfin, ne tenez pas compte des limites liées à Vue.js, puisque c’était ma première utilisation. Voilà pour mon retour ! Concernant la base de données, j’ai volontairement simplifié au maximum. Certaines relations n’ont pas été implémentées dans un souci de rapidité. Par exemple, dans l’affichage des tournois, on ne remonte que les IDs, car je n’ai pas mis en place les relations permettant de retrouver les noms des joueurs ou des équipes. C’était vraiment pensé comme un "proof of concept" rapide, en deux heures, plutôt qu’une version aboutie. Pour l’utilisation de l’IA, je m’en suis servi pour générer le CSS ainsi qu’un jeu de données complet. Cela m’a fait gagner un temps précieux et m’a permis de me concentrer sur les aspects essentiels de l’implémentation. Bien sûr, je n’ai pas eu le temps d’implémenter certaines fonctionnalités essentielles comme l’authentification, la protection des routes, ou un espace administrateur pour la gestion globale. Ce genre de tâches aurait pris beaucoup plus de temps. J’ai préféré me concentrer sur un backend fonctionnel, un jeu de données affichable, et une vue simple avec des routes, démontrant que j’ai su rapidement utiliser les bases de Vue.
J'ai mis en place une dockerisation de l'application, mais uniquement en mode développement. En production, j'aurais configuré un environnement plus robuste, incluant un build de l’application front et un serveur NGINX avec un reverse proxy pour gérer les requêtes.


---

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
