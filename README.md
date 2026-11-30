# Laboration 2.2, Skapa REST-webbtjänst med backend-ramverk
Detta är en laboration i _Webbutveckingsprogrammet_ på Mittuniveristetet.

Repot innehåller kod för ett enkelt REST API som är byggt med NestJS.
APIet är byggt för att hantera tv-spel med namn, konsol, speltimmar, betyg, multiplayer och om man spelat ut spelet.
CRUD är implementerat,

## Redovsning
[Webbtjänst](https://spel-api.onrender.com/api/games)

## Databas
APIet använder MongoDb som databas med Mongoose.


| Collection  | Field        |
| ----------- | ----------- |
| games         | **id**(ObjectID), **namn**(TEXT), **plattform**(TEXT), **speltid_timmar**(INT), **betyg**(INT), **fardigspelat**(BOOL), **multiplayer**, (BOOL)      |

## Användning
Tabellen nedan beskriver olika sätt att nå APIet.

| Metod      | Endpoint | Beskrivning  |
| ----------- | ----------- | ----------- |
| GET      | /games       |  Hämtar alla inlagda spel  |
| GET   | /games/:ID        |  Hämtar spel med specifikt angivet ID  |
| POST      | /games       |  Lagarar nytt spel. Kräver att spel-objekt skickas med i body, se struktur längre ned.  |
| PUT   | /games/:ID        | Ändrar alla fält i ett spel med specifikt angivet ID. Kräver att spel-objekt skickas med i body, se struktur längre ned. |
| PATCH   | /games/:ID        | Ändrar valfritt antal fält (minst ett) i ett spel med specifikt angivet ID. Kräver att spel-objekt skickas med i body, se struktur längre ned. |
| DELETE      | /games/:ID       | Raderar ett spel med specifikt angivet ID  |

Ett spel-objekt returneras som JSON med nedan struktur:
```json
{
  "namn": "Spelets namn",
  "plattform": "PlayStation 5",
  "speltid_timmar": 100,
  "fardigspelat": true,
  "multiplayer": false,
  "betyg": 5,
  "id": "6b0dc22ad8199bdd354060f6"
}
```

Ett spel-objekt skickas som JSON med nedan struktur:
```json
{
  "namn": "Spelets namn",
  "plattform": "Konsol",
  "speltid_timmar": 100,
  "fardigspelat": true,
  "multiplayer": false,
  "betyg": 5
}
```

## Kontakt
 Vill du komma i kontakt med mig?


**Hanna Lindkvist** \
✉️ [hali2507@student.miun.se](mailto:hali2507@student.miun.se)
