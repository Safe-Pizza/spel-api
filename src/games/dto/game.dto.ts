import { IsBoolean, IsInt, IsNotEmpty, IsString, Max, Min } from "class-validator";


export class GameDto {
  @IsString({ message: 'namn är obligatoriskt och måste vara en text' })
  @IsNotEmpty({ message: 'namn får inte vara tomt' })
  namn: string;

  @IsString({ message: 'plattform är obligatoriskt och måste vara en text' })
  @IsNotEmpty({ message: 'plattform får inte vara tomt' })
  plattform: string;

  @IsInt({ message: 'speltid_timmar är obligatoriskt och måste vara ett heltal' })
  @Min(0, { message: 'speltid_timmar får inte vara negativt' })
  speltid_timmar: number;

  @IsInt({ message: 'betyg är obligatoriskt och måste vara ett heltal' })
  @Min(1, { message: 'betyg måste vara mellan 1 och 10' })
  @Max(10, { message: 'betyg måste vara mellan 1 och 10' })
  betyg: number;

  @IsBoolean({ message: 'färdigspelat är obligatoriskt och måste vara true eller false' })
  färdigspelat: boolean;

  @IsBoolean({ message: 'multiplayer är obligatoriskt och måste vara true eller false' })
  multiplayer: boolean;
}