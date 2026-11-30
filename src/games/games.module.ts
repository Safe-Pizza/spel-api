import { Module } from '@nestjs/common';
import { GamesService } from './games.service.js';
import { GamesController } from './games.controller.js';
import { Game, GameSchema } from './schemas/game.schema.js';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [MongooseModule.forFeature([{ name: Game.name, schema: GameSchema }])], //import av mongooseschemat i modulen
  controllers: [GamesController],
  providers: [GamesService],
})
export class GamesModule {}
