import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface HairStyle {
    name: string;
    description: string;
    category: string;
}
export interface HaircutGuide {
    title: string;
    steps: string;
}
export interface backendInterface {
    getAllHairStyles(): Promise<Array<HairStyle>>;
    getAllHaircutGuides(): Promise<Array<HaircutGuide>>;
    getHairStyle(name: string): Promise<HairStyle | null>;
    getHaircutGuide(title: string): Promise<HaircutGuide | null>;
}
