FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

ARG DATABASE_URL
ENV DATABASE_URL=$DATABASE_URL

RUN npx prisma generate
RUN npm run build

RUN chmod +x ./docker/entrypoint.sh

EXPOSE 3000

CMD ["sh", "./docker/entrypoint.sh"]
