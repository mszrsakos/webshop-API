# webshop-API

## Elindítás

1. Hozd létre a `webshop_api` adatbázist MySQL-ben.
2. Másold le a `.env.example` fájlt `.env` néven, és állítsd be a saját MySQL-felhasználód adatait.
3. Telepítsd a csomagokat: `npm install`
4. Hozd létre a táblákat: `npm run db:sync`
5. Töltsd fel a mintaadatokat: `npm run db:seed`

A seed többször is futtatható. Az első futás után a következő futás nem hoz létre új rekordokat. A `.env` fájlt és a `node_modules` mappát ne commitold.
