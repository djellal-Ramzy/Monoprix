# syntax=docker/dockerfile:1

FROM node:20-alpine AS base
WORKDIR /usr/src/app
COPY package.json package-lock.json* ./
COPY apps/admin/package.json apps/admin/package.json
COPY packages ./packages

FROM base AS development
RUN npm install
COPY apps/admin ./apps/admin
WORKDIR /usr/src/app/apps/admin
EXPOSE 3001
CMD ["sh", "-c", "npm run build -w @monoprix/shared && npm run build -w @monoprix/ui && npm run dev -w @monoprix/admin"]

FROM base AS build
ARG NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
RUN npm install
COPY apps/admin ./apps/admin
RUN npm run build -w @monoprix/shared && npm run build -w @monoprix/ui
WORKDIR /usr/src/app/apps/admin
RUN npm run build

FROM node:20-alpine AS production
WORKDIR /usr/src/app/apps/admin
ENV NODE_ENV=production
COPY --from=build /usr/src/app/apps/admin/.next ./.next
COPY --from=build /usr/src/app/apps/admin/public ./public
COPY --from=build /usr/src/app/apps/admin/package.json ./package.json
COPY --from=build /usr/src/app/packages ./packages
COPY --from=build /usr/src/app/node_modules /usr/src/app/node_modules
EXPOSE 3001
CMD ["npx", "next", "start", "-p", "3001"]
