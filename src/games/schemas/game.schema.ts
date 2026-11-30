import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type GameDocument = HydratedDocument<Game>;

@Schema({ versionKey: false })
export class Game {
  @Prop({ required: true })
  namn: string;

  @Prop({ required: true })
  plattform: string;

  @Prop({ required: true, min: 0 })
  speltid_timmar: number;

  @Prop({ required: true, min: 1, max: 10 })
  betyg: number;

  @Prop({ required: true })
  färdigspelat: boolean;

  @Prop({ required: true })
  multiplayer: boolean;
}

export const GameSchema = SchemaFactory.createForClass(Game);