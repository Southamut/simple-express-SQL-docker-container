FROM node:20-alpine

# create folder of this work
WORKDIR /usr/src/app

# install npm package and install express, nodemon
RUN npm init -y && npm install express nodemon

# copy all this to container
COPY . .

EXPOSE 3000

# run server by nodemon(in container)
CMD ["npx", "nodemon", "index.js"]