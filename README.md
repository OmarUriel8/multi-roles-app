# Descripción

Aplicación para manejo de roles y permisos

## Correr en dev

1. Clonar el repositorio
2. Crear una copia del archivo `.env.template` y renombrarlo a `.env` y cambiar las varibles de entorno
3. Para la variable de entorno **AUTH_SECRET** ejecutar `npx auth secret` y copiar de .env.local a .env
4. Instalar dependencias `npm install`
5. Levantar la base de datos `docker compose up -d`
6. Correr las migraciones de Prisma `npx prisma migrate dev`
7. Llenar la base de datos `npm run db:seed`
8. Correr el proyecto `npm run dev`

## Prisma Comands

```
npx prisma init

npx prisma migrate dev

npx prisma migrate deploy

npx prisma generate

```

Si se hacen cambios a nivel base de datos podemos pasarlos a codigo con los siguientes comandos

```
npx prisma db pull
npx prisma generate
```

generate puede que marque error, se hace por si no sincronizo el cliente de prisma que usamos en el codigo

Si se modifica el schema y se hace la migracion puede marcar error y indicar que va a borrar la tabla y los datos en general se usa `npx prisma migrate reset` y luego `npx prisma migrate dev`

Si no se quiere perder los datos hacer un **push**

```
npx prisma db push
```

## Correr en produccion
