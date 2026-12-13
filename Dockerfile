# Imagen base liviana de Node
FROM node:20-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiar package.json primero (aprovecha la cache)
COPY package.json .

# Copiar el codigo
COPY app.js .

# Puerto que expone la app
EXPOSE 3000

# Comando para arrancar
CMD ["npm", "start"]
