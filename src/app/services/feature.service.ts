import { inject, Service } from '@angular/core';
import { BaseService } from './base.service';
import { BackendResponse } from '../models/utils.model';
import { Feature } from '../models/feature.model';
import { HttpClient } from '@angular/common/http';

@Service()
export class FeatureService extends BaseService<Feature> {
    private readonly http = inject(HttpClient);

    getAll() {
        return this.http.get<BackendResponse<Feature>>(`${this.API}feature`);
    }
}
