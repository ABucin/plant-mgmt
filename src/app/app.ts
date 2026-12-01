import { Component, computed, DestroyRef, inject, signal, Signal } from '@angular/core';
import { LocationService } from './services/location.service';
import { ILocation } from './models/location.model';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, finalize, map, tap } from 'rxjs';
import { PlantService } from './services/plant.service';
import { RoomService } from './services/room.service';
import { Room } from './models/room.model';
import { Plant } from './models/plant.model';
import { DatePipe } from '@angular/common';
import { FeatureService } from './services/feature.service';
import { Feature, FeatureForm } from './models/feature.model';
import { Card } from '@openng/optimus-ui/card';
import { TableModule } from '@openng/optimus-ui/table';
import { ToggleSwitch } from '@openng/optimus-ui/toggleswitch';
import { FormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { Toast } from '@openng/optimus-ui/toast';
import { MessageService } from '@openng/optimus-ui/api';

@Component({
    imports: [DatePipe, Card, TableModule, ToggleSwitch, FormsModule, FormField, Toast],
    providers: [MessageService],
    selector: 'app-root',
    styleUrl: './app.scss',
    templateUrl: './app.html',
})
export class App {
    protected readonly homeService = inject(LocationService);
    protected readonly roomService = inject(RoomService);
    protected readonly plantService = inject(PlantService);
    protected readonly featureService = inject(FeatureService);
    protected readonly messageService = inject(MessageService);
    protected readonly destroyRef = inject(DestroyRef);

    private featureFormModel = signal<FeatureForm>({
        items: [],
    });
    private featureForm = form(this.featureFormModel);
    private featureFields = computed(() => [...this.featureForm.items]);

    public locations: Signal<ILocation[]> = toSignal(
        this.homeService.getAll()
            .pipe(
                map((r) => r.data),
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

    public features: Signal<Feature[]> = toSignal(
        this.featureService.getAll()
            .pipe(
                map((r) => r.data),
                tap((d) => this.featureForm.items()
                               .value
                               .set(d)),
                finalize(() => this.isLoadingFeatures.set(false)),
            ),
        {
            initialValue: [],
        },
    );

    public isLoadingLocations = signal(true);
    public isLoadingRooms = signal(true);
    public isLoadingPlants = signal(true);
    public isLoadingFeatures = signal(true);

    public updateFeature(feature: Feature): void {
        this.featureService
            .update(feature)
            .pipe(
                tap(() =>
                    this.messageService.add({
                        severity: 'success',
                        summary: 'Success',
                        detail: 'Feature updated successfully.',
                    }),
                ),
                catchError(() => {
                    this.messageService.add({
                        severity: 'error',
                        summary: 'Error',
                        detail: 'Could not update feature.',
                    });

                    return EMPTY; 
                }),
                takeUntilDestroyed(this.destroyRef),
            )
            .subscribe();
    }
}
