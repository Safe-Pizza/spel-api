import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Game, GameDocument } from './schemas/game.schema.js';
import { Model } from 'mongoose';
import { GameDto, PatchGameDto } from './games.schemas.js';

@Injectable()
export class GamesService {
  constructor(@InjectModel(Game.name) private readonly gameModel: Model<Game>) { }

  findAll(): Promise<GameDocument[]> {
    return this.gameModel.find();
  }

  async findOne(id: string): Promise<GameDocument> {
    return (await this.gameModel.findById(id)) ?? notFound(id);
  }

  create(dto: GameDto): Promise<GameDocument> {
    return this.gameModel.create(dto);
  }

  async update(id: string, dto: GameDto): Promise<GameDocument> {

    const game = await this.gameModel.findOneAndUpdate(
      { _id: id },
      { $set: dto },
      { returnDocument: 'after', runValidators: true },
    );
    return game ?? notFound(id);
  }

  async updatePatch(id: string, dto: GameDto | PatchGameDto): Promise<GameDocument> {
  const game = await this.gameModel.findOneAndUpdate(
    { _id: id },
    { $set: dto },
    { returnDocument: 'after', runValidators: true },
  );
  return game ?? notFound(id);
}

  async remove(id: string): Promise<void> {
    const { deletedCount } = await this.gameModel.deleteOne({ _id: id });
    if (deletedCount === 0) {
      notFound(id);
    }
  }
}

function notFound(id: string): never {
  throw new NotFoundException(`Spel med id ${id} hittades inte`);
}
