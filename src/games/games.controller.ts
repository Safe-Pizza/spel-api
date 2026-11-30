import { Controller, Get, Post, Body, Param, Delete, Put, HttpCode } from '@nestjs/common';
import { GamesService } from './games.service.js';
import { gameSchema, objectId, type GameDto } from './games.schemas.js';

const gameId = { schema: objectId };

@Controller('games')
export class GamesController {
  constructor(private readonly gamesService: GamesService) { }

  @Get()
  findAll() {
    return this.gamesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.gamesService.findOne(id);
  }

  @Post()
  create(@Body({ schema: gameSchema }) dto: GameDto) {
    return this.gamesService.create(dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', gameId) id: string) {
    return this.gamesService.remove(id);
  }
}
