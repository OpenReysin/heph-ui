FROM node:20-alpine

RUN corepack enable && corepack prepare pnpm@9.0.6 --activate

WORKDIR /app

COPY package.json pnpm-workspace.yaml pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --ignore-scripts

COPY . .

CMD ["sh"]