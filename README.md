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



---

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
