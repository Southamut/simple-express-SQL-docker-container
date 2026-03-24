FROM node:20-alpine

# create folder of this work
WORKDIR /usr/src/app

# define package that we need before build
COPY package*.json ./

# install npm package from package.json so it up to date
RUN npm install

# copy all this to container
COPY . .

EXPOSE 3000

# run server by nodemon(in container)
CMD ["npx", "nodemon", "index.js"]