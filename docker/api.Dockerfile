# syntax=docker/dockerfile:1

FROM node:20-alpine AS base
WORKDIR /usr/src/app
COPY package.json package-lock.json* ./
COPY apps/api/package.json apps/api/package.json
COPY packages ./packages

FROM base AS development
RUN npm install
COPY apps/api ./apps/api
WORKDIR /usr/src/app/apps/api
EXPOSE 4000
CMD ["sh", "-c", "npm run build -w @monoprix/shared && npm run start:dev -w @monoprix/api"]

FROM base AS build
RUN npm install
COPY apps/api ./apps/api
WORKDIR /usr/src/app/apps/api
RUN npm run build -w @monoprix/shared \
    && DATABASE_URL='postgresql://monoprix:monoprix@localhost:5432/monoprix?schema=public' npx prisma generate \
    && npm run build

FROM node:20-alpine AS production
WORKDIR /usr/src/app
ENV NODE_ENV=production
COPY package.json package-lock.json* ./
COPY apps/api/package.json apps/api/package.json
COPY packages ./packages
COPY --from=build /usr/src/app/packages/shared/dist ./packages/shared/dist
RUN npm install --omit=dev
COPY --from=build /usr/src/app/apps/api/dist ./apps/api/dist
COPY --from=build /usr/src/app/apps/api/prisma ./apps/api/prisma
WORKDIR /usr/src/app/apps/api
EXPOSE 4000
CMD ["node", "dist/main.js"]
