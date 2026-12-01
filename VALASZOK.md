# 1. Mi a különbség a User és a Customer tábla között?

A User a dolgozók és adminok belépési adatait tárolja. A Customer a vásárlók elérhetőségi és szállítási adatait.

# 2. Miért kell a User modellnek defaultScope, és miért nem kell a Customernek?

A User alapból elrejti a jelszót, amit belépéskor a withPassword scope-pal kérek le. A Customernek nincs jelszava.

# 3. Mi történik, ha kitörlöd a MYSQL_HOST sort a .env-ből? Próbáld ki!

A config alapértelmezésként a localhostot használja, ezért a helyi MySQL-hez csatlakozik.

# 4. Miért nem duplikál a seed, ha kétszer futtatod?

A findOrCreate email vagy terméknév alapján keres, és csak a hiányzó rekordot hozza létre.
