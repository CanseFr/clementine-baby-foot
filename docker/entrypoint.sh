#!/bin/sh
set -e

until nc -z mysql 3306; do
  sleep 2
done

npx prisma migrate deploy

if [ "$RUN_SEED" = "true" ]; then
  npx prisma db seed
fi

node dist/src/main
