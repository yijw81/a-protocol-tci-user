FROM node:20.11.1-alpine
WORKDIR /app

COPY package.json /app/
COPY yarn.lock /app/
# RUN yarn install
RUN yarn install --frozen-lockfile

COPY . ./

RUN yarn build

EXPOSE 4173

CMD ["yarn", "preview", "--host", "0.0.0.0"]




