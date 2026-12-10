import { Component, computed, DestroyRef, inject, signal, Signal } from '@angular/core';
import { Card } from '@openng/optimus-ui/card';
import { TableModule } from '@openng/optimus-ui/table';
import { ToggleSwitch } from '@openng/optimus-ui/toggleswitch';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Feature, FeatureForm } from '../../models/feature.model';
import { catchError, EMPTY, finalize, map, tap } from 'rxjs';
import { MessageService } from '@openng/optimus-ui/api';
import { FeatureService } from '../../services/feature.service';
import { form, FormField } from '@angular/forms/signals';

@Component({
    selector: 'pm-settings',
    templateUrl: './settings.component.html',
    imports: [Card, TableModule, ToggleSwitch, FormField],
    styleUrls: ['./settings.component.scss'],
})
export class SettingsComponent {
    protected readonly featureService = inject(FeatureService);
    protected readonly messageService = inject(MessageService);
    protected readonly destroyRef = inject(DestroyRef);

    public isLoadingFeatures = signal(true);

    private featureFormModel = signal<FeatureForm>({
        items: [],
    });
    private featureForm = form(this.featureFormModel);

    private featureFields = computed(() => [...this.featureForm.items]);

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
