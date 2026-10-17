# syntax=docker/dockerfile:1

FROM node:20-alpine AS base
WORKDIR /usr/src/app
COPY package.json package-lock.json* ./
COPY apps/storefront/package.json apps/storefront/package.json
COPY packages ./packages

FROM base AS development
RUN npm install
COPY apps/storefront ./apps/storefront
WORKDIR /usr/src/app/apps/storefront
EXPOSE 3000
CMD ["sh", "-c", "npm run build -w @monoprix/shared && npm run build -w @monoprix/ui && npm run dev -w @monoprix/storefront"]

FROM base AS build
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
RUN npm install
COPY apps/storefront ./apps/storefront
RUN npm run build -w @monoprix/shared && npm run build -w @monoprix/ui
WORKDIR /usr/src/app/apps/storefront
RUN npm run build

FROM node:20-alpine AS production
WORKDIR /usr/src/app/apps/storefront
ENV NODE_ENV=production
COPY --from=build /usr/src/app/apps/storefront/.next ./.next
COPY --from=build /usr/src/app/apps/storefront/public ./public
COPY --from=build /usr/src/app/apps/storefront/package.json ./package.json
COPY --from=build /usr/src/app/packages ./packages
COPY --from=build /usr/src/app/node_modules /usr/src/app/node_modules
EXPOSE 3000
CMD ["npx", "next", "start", "-p", "3000"]
