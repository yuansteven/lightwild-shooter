FROM node:22-alpine
WORKDIR /app
COPY package.json server.js multiplayer.html single.html ./
RUN npm install --omit=dev
EXPOSE 8080
CMD ["node","server.js"]
