import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({
    collection: 'games',
    versionKey: false, // ingen __v fält
    toJSON: {
        virtuals: true, // lägger till `id` (ObjectId som sträng) vid konv till JSON
        transform: (_doc, ret: Record<string, unknown>) => { //tar bort _ innan id
            delete ret._id;
            return ret;
        },
    },
})

export class Game { // variabler för data i databasen, når mongoose validering efter zod schema
    @Prop({ required: true })
    namn: string;

    @Prop({ required: true })
    plattform: string;

    @Prop({ required: true, min: 0 })
    speltid_timmar: number;

    @Prop({ min: 1, max: 10 })
    betyg?: number;

    @Prop({ required: true })
    fardigspelat: boolean;

    @Prop({ required: true })
    multiplayer: boolean;
}

export type GameDocument = HydratedDocument<Game>; //typ för mongoosedokument
export const GameSchema = SchemaFactory.createForClass(Game); //mongoose schemat