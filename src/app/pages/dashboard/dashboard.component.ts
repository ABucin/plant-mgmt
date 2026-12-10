import { Component, inject, signal, Signal } from '@angular/core';
import { Card } from '@openng/optimus-ui/card';
import { DatePipe } from '@angular/common';
import { TableModule } from '@openng/optimus-ui/table';
import { FormsModule } from '@angular/forms';
import { MessageService } from '@openng/optimus-ui/api';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, finalize, map } from 'rxjs';
import { ILocation } from '../../models/location.model';
import { LocationService } from '../../services/location.service';
import { RoomService } from '../../services/room.service';
import { PlantService } from '../../services/plant.service';
import { HttpErrorResponse, HttpStatusCode } from '@angular/common/http';
import { Room } from '../../models/room.model';
import { Plant } from '../../models/plant.model';

@Component({
    selector: 'pm-dashboard',
    templateUrl: './dashboard.component.html',
    imports: [
        DatePipe,
        Card,
        FormsModule,
        TableModule,
    ],
    providers: [MessageService],
    styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
    protected readonly homeService = inject(LocationService);
    protected readonly roomService = inject(RoomService);
    protected readonly plantService = inject(PlantService);

    public locations: Signal<ILocation[]> = toSignal(
        this.homeService.getAll()
            .pipe(
                map((r) => r.data),
                catchError((err: HttpErrorResponse) => {
                    const code = err.error.statusCode;

                    switch (code) {
                        case HttpStatusCode.NotFound: {
                            return [];
                        }
                    }

                    return EMPTY;
                }),
                finalize(() => this.isLoadingLocations.set(false)),
            ),
        {
            initialValue: [],
        },
    );

    public rooms: Signal<Room[]> = toSignal(
        this.roomService.getAll()
            .pipe(
                map((r) => r.data),
                finalize(() => this.isLoadingRooms.set(false)),
            ),
        {
            initialValue: [],
        },
    );

    public plants: Signal<Plant[]> = toSignal(
        this.plantService.getAll()
            .pipe(
                map((r) => r.data),
                finalize(() => this.isLoadingPlants.set(false)),
            ),
        {
            initialValue: [],
        },
    );

    public isLoadingLocations = signal(true);
    public isLoadingRooms = signal(true);
    public isLoadingPlants = signal(true);

}
