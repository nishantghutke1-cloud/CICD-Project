FROM  node:22-alpine

WORKDIR /nodeapp

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 8080

CMD ["node","index"]