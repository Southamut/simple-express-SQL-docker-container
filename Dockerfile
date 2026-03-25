FROM node:20-alpine

# Install openssl & libc6-compat to run Prisma Engine on Alpine
RUN apk add --no-cache openssl libc6-compat

# create folder of this work
WORKDIR /usr/src/app

# define package that we need before build
COPY package*.json ./

# install npm package from package.json so it up to date
RUN npm install

# create client from prisma
COPY prisma ./prisma/
RUN npx prisma generate

# copy all this to container
COPY . .

EXPOSE 3000

# run server by nodemon(in container)
CMD npx prisma db push && npx nodemon index.js