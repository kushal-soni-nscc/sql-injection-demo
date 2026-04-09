FROM node:20-alpine

WORKDIR /app

RUN corepack enable

COPY package.json pnpm-lock.yaml ./
RUN pnpm install --prod --frozen-lockfile

COPY app.js db.js ./
COPY routes ./routes
COPY views ./views

EXPOSE 3000

CMD ["node", "app.js"]
