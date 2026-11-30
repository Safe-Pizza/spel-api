import { Controller, Get, Post, Body, Param, Delete, Put, HttpCode, Patch } from '@nestjs/common';
import { GamesService } from './games.service.js';
import { gameSchema, objectId, type PatchGameDto, patchGameSchema, type GameDto } from './games.schemas.js';

const gameId = { schema: objectId }; //validering för id, ger 400 innan förfrågan mot databas

@Controller('games') //alla routes börjar med games
export class GamesController {
  constructor(private readonly gamesService: GamesService) { } //injicera service

  @Get() //GET /games: hämtar alla spel
  findAll() {
    return this.gamesService.findAll();
  }

  @Get(':id') // GET /games/id: hämtar ett spel
  findOne(@Param('id', gameId) id: string) {
    return this.gamesService.findOne(id);
  }

  @Post() //POST /games: skapar ett nytt spel
  create(@Body({ schema: gameSchema }) dto: GameDto) {
    return this.gamesService.create(dto);
  }

  @Put(':id') //PUT /games/id: ändrar alla fält för spelet
  update(@Param('id', gameId) id: string, @Body({ schema: gameSchema }) dto: GameDto) {
    return this.gamesService.update(id, dto);
  }

  @Patch(':id') //PATCH /games/id: ändrar minst ett fält för spelet
  updatePatch(@Param('id', gameId) id: string, @Body({ schema: patchGameSchema }) dto: PatchGameDto) {
    return this.gamesService.updatePatch(id, dto);
  }

  @Delete(':id') //DELETE /games/id: raderar ett spel
  @HttpCode(204)
  remove(@Param('id', gameId) id: string) {
    return this.gamesService.remove(id);
  }
}
