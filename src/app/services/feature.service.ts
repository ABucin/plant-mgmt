import { inject, Service } from '@angular/core';
import { BaseService } from './base.service';
import { BackendResponse } from '../models/utils.model';
import { Feature } from '../models/feature.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class FeatureService extends BaseService<Feature> {
    private readonly http = inject(HttpClient);

    getAll() {
        return this.http.get<BackendResponse<Feature>>(`${this.API}feature`);
    }

    update(feature: Feature): Observable<unknown> {
        const url = `${this.API}feature/${feature.name}`;

        return feature.enabled ? this.http.post(url, {}) : this.http.delete(url);
    }
}
