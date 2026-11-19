import { Entity } from './utils.model';
import { Room } from './room.model';

export interface Plant extends Entity {
    name: string;
    scientificName: string;
    wateredOn: Date;
    room: Room;
}
