FROM node:18

WORKDIR /docker-first

COPY . .

RUN npm i

EXPOSE 5001

CMD ["node", "index.js"]