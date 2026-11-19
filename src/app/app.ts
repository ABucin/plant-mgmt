import { Component, inject, signal, Signal } from '@angular/core';
import { LocationService } from './services/location.service';
import { ILocation } from './models/location.model';
import { toSignal } from '@angular/core/rxjs-interop';
import { finalize, map } from 'rxjs';
import { PlantService } from './services/plant.service';
import { RoomService } from './services/room.service';
import { Room } from './models/room.model';
import { Plant } from './models/plant.model';
import { DatePipe } from '@angular/common';
import { FeatureService } from './services/feature.service';
import { Feature } from './models/feature.model';
import { Card } from '@openng/optimus-ui/card';
import { TableModule } from '@openng/optimus-ui/table';

@Component({
    imports: [DatePipe, Card, TableModule],
    selector: 'app-root',
    styleUrl: './app.scss',
    templateUrl: './app.html',
})
export class App {
    protected readonly homeService = inject(LocationService);
    protected readonly roomService = inject(RoomService);
    protected readonly plantService = inject(PlantService);
    protected readonly featureService = inject(FeatureService);

    public locations: Signal<ILocation[]> = toSignal(
        this.homeService.getAll().pipe(
            map((r) => r.data),
            finalize(() => this.isLoadingLocations.set(false))
        ),
        {
            initialValue: [],
        }
    );

    public rooms: Signal<Room[]> = toSignal(
        this.roomService.getAll().pipe(
            map((r) => r.data),
            finalize(() => this.isLoadingRooms.set(false))
        ),
        {
            initialValue: [],
        }
    );

    public plants: Signal<Plant[]> = toSignal(
        this.plantService.getAll().pipe(
            map((r) => r.data),
            finalize(() => this.isLoadingPlants.set(false))
        ),
        {
            initialValue: [],
        }
    );

    public features: Signal<Feature[]> = toSignal(
        this.featureService.getAll().pipe(
            map((r) => r.data),
            finalize(() => this.isLoadingFeatures.set(false))
        ),
        {
            initialValue: [],
        }
    );

    public isLoadingLocations = signal(true);
    public isLoadingRooms = signal(true);
    public isLoadingPlants = signal(true);
    public isLoadingFeatures = signal(true);
}
