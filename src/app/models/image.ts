export class Image {
    constructor(
        public id?: number,
        public name?: string,
        public url: string = "",
        public isThumbnail?: boolean,
        public date?: string,
        public collectionId?: number,
        public paintingId?: number,
        public eventId?: number
    ) {}
}