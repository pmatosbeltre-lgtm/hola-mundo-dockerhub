# Hola Mundo con Docker - Practica DevOps

Cambia `TU_USUARIO` por tu usuario de Docker Hub (en minusculas).

## 1. Construir la imagen
```bash
docker build -t TU_USUARIO/hola-mundo:1.0 .
```
Mac con chip M1/M2/M3:
```bash
docker buildx build --platform linux/amd64 -t TU_USUARIO/hola-mundo:1.0 .
```

## 2. Probar
```bash
docker run -d -p 3000:3000 --name hola TU_USUARIO/hola-mundo:1.0
```
Abrir http://localhost:3000

```bash
docker stop hola
docker rm hola
```

## 3. Subir a Docker Hub
```bash
docker login
docker push TU_USUARIO/hola-mundo:1.0
docker tag TU_USUARIO/hola-mundo:1.0 TU_USUARIO/hola-mundo:latest
docker push TU_USUARIO/hola-mundo:latest
```

## 4. URL para entregar
```
https://hub.docker.com/r/TU_USUARIO/hola-mundo
```
(El repositorio debe estar en Public)
