ARG NODE_VERSION=22.12.0
FROM node:${NODE_VERSION}-alpine AS deps

RUN apk add --no-cache libc6-compat

WORKDIR /app

COPY package.json yarn.lock ./

RUN yarn install --frozen-lockfile

FROM node:${NODE_VERSION}-alpine AS builder
WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Disable Next.js telemetry
ENV NEXT_TELEMETRY_DISABLED=1

# Build the Next.js standalone app
RUN yarn build

# --- Prune unnecessary files to shrink image ---
RUN yarn cache clean

ENV PORT=3000

# Expose app port
EXPOSE 3000

CMD ["yarn", "start"]
