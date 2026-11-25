# Pasos para pasar de js a ts

1. Instalar TypeScript y los tipos de node con npm install -D typescript @types/node tsx
2. Crear el tsconfig.json con npx tsc --init
3. Agregar scripts para correr el proyecto en package.json
   {
   "dev": "tsx watch src/index.ts",
   "build": "tsc",
   "start": "node dist/index.js"
   }

# Explicación simple de la arquitectura a utilizar (hexagonal)

1. Dominio: el corazón

Es lo que sería cierto aunque no existiera ninguna API. Contiene:

- Entidades: objetos con identidad, como Movie, User o Subscription.
- Value Objects: valores que se validan solos, como Email, MovieId o Rating.
- Reglas de negocio: por ejemplo, "una película +18 no se muestra en un perfil infantil".
- Errores de dominio: MovieNotFoundError, InvalidRatingError.

No puede contener ni Express, ni SQL, ni req/res. Solo TypeScript puro.

2. Aplicación: los casos de uso

Define qué puede hacer el sistema. Cada caso de uso es una acción concreta:

- CreateMovie, GetMovieById, ListCatalog, AddToWatchlist

Esta capa también define los puertos: interfaces que describen lo que el caso de uso necesita del exterior, sin decir cómo se implementa. Por ejemplo: "necesito algo que guarde películas", y eso es MovieRepository.

3. Infraestructura: los adaptadores

Aquí va todo lo concreto y reemplazable:

- Adaptadores de entrada (driving): reciben peticiones y llaman a los casos de uso. Ejemplos: controllers y rutas HTTP, un CLI, un consumidor de colas.
- Adaptadores de salida (driven): implementan los puertos. Ejemplos: PostgresMovieRepository, InMemoryMovieRepository, S3VideoStorage.
- Composición: el lugar donde se crean las instancias

# Prisma

1. npm install @prisma/client @prisma/adapter-pg pg
2. npm install -D prisma @types/pg
3. Inicializar: npx prisma init --datasource-provider postgresql --output ../src/generated/prisma. Esto crea prisma/schema.prisma y prisma.config.ts.
4. Crear tablas
5. npx prisma migrate dev --name init
6. npx prisma generate para generar el cliente
