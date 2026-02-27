import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface Photo {
    url: string;
    songData?: string;
    caption: string;
}
export interface TimelineEvent {
    date: string;
    description: string;
    photo?: string;
}
export interface backendInterface {
    addPhoto(url: string, caption: string, songData: string | null): Promise<void>;
    addReason(id: bigint, text: string, imageUrl: string): Promise<void>;
    addTimelineEvent(id: bigint, date: string, description: string, photo: string | null): Promise<void>;
    clearMainSong(): Promise<void>;
    clearPhotoSong(index: bigint): Promise<void>;
    getMainSong(): Promise<string | null>;
    getPhotos(): Promise<Array<Photo>>;
    getTimeline(): Promise<Array<TimelineEvent>>;
    setMainSong(songData: string): Promise<void>;
    setPhotoSong(index: bigint, songData: string): Promise<void>;
    uploadPhoto(file: ExternalBlob): Promise<ExternalBlob>;
}
