import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({
    collection: 'games',
    versionKey: false, // ingen __v
    toJSON: {
        virtuals: true, // lägger till `id` (ObjectId som sträng)
        transform: (_doc, ret: Record<string, unknown>) => {
            delete ret._id;
            return ret;
        },
    },
})

export class Game {
    @Prop({ required: true })
    namn: string;

    @Prop({ required: true })
    plattform: string;

    @Prop({ required: true, min: 0 })
    speltid_timmar: number;

    @Prop({ min: 1, max: 10 })
    betyg: number;

    @Prop({ required: true })
    fardigspelat: boolean;

    @Prop({ required: true })
    multiplayer: boolean;
}

export type GameDocument = HydratedDocument<Game>;
export const GameSchema = SchemaFactory.createForClass(Game);