export interface Feature {
    name: string;
    displayName: string;
    description: string;
    enabled: boolean;
}

export interface FeatureForm {
    items: Feature[];
}
