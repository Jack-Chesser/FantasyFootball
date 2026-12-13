# Fantasy Football API

## Description

This project is a REST API built with Node.js, Express, Sequelize, and SQLite. The API allows users to manage fantasy football teams, players, and bets.

## Installation

```bash
npm install
```

## Setup Database

```bash
npm run setup
```

## Seed Database

```bash
npm run seed
```

## Start Server

```bash
npm start
```

## Run Tests

```bash
npm test
```

## API Endpoints

### Teams

GET /teams

GET /teams/:id

POST /teams

PUT /teams/:id

DELETE /teams/:id

### Players

GET /players

GET /players/:id

POST /players

PUT /players/:id

DELETE /players/:id

### Bets

GET /bets

GET /bets/:id

POST /bets

PUT /bets/:id

DELETE /bets/:id

## Example Team JSON

```json
{
  "teamName": "Taylorville Tigers",
  "ownerName": "Jack"
}
```

## Example Player JSON

```json
{
  "playerName": "Josh Allen",
  "position": "QB",
  "nflTeam": "Bills",
  "value": 95
}
```

## Example Bet JSON

```json
{
  "betDescription": "Chiefs beat Broncos",
  "amount": 100,
  "status": "Pending"
}
```