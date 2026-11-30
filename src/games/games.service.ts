import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Game, GameDocument } from './schemas/game.schema.js';
import { Model } from 'mongoose';
import { GameDto, PatchGameDto } from './games.schemas.js';

@Injectable()
export class GamesService {
  constructor(@InjectModel(Game.name) private readonly gameModel: Model<Game>) { } //mongoose modell för game

  //hämta alla spel
  findAll(): Promise<GameDocument[]> {
    return this.gameModel.find();
  }

  //hämta ett spel med id
  async findOne(id: string): Promise<GameDocument> {
    return (await this.gameModel.findById(id)) ?? notFound(id);
  }

  //skapa ett spel
  create(dto: GameDto): Promise<GameDocument> {
    return this.gameModel.create(dto);
  }

  //uppdatera spel med id, ersätter hela spelet, betyg valfritt hantering: om tom tas bort
  async update(id: string, dto: GameDto): Promise<GameDocument> {
    const { betyg, ...resten } = dto;
    const update = betyg === undefined ? { $set: resten, $unset: { betyg: '' } } : { $set: dto };

    const game = await this.gameModel.findOneAndUpdate({ _id: id }, update, {
      returnDocument: 'after',
      runValidators: true,
    });
    return game ?? notFound(id);
  }

  //uppdatera spel med id, ändrar valfritt antal fält, minst ett fält
  async updatePatch(id: string, dto: PatchGameDto): Promise<GameDocument> {
    const game = await this.gameModel.findOneAndUpdate(
      { _id: id },
      { $set: dto },
      { returnDocument: 'after', runValidators: true },
    );
    return game ?? notFound(id);
  }

  //Raderar ett spel
  async remove(id: string): Promise<void> {
    const { deletedCount } = await this.gameModel.deleteOne({ _id: id });
    if (deletedCount === 0) {
      notFound(id);
    }
  }
}

//funktion för om ett spel inte hittas, mongoose returnerar null, felmeddelande och never typ för att lösa promise<gamedocument>
function notFound(id: string): never {
  throw new NotFoundException(`Spel med id ${id} hittades inte`);
}
