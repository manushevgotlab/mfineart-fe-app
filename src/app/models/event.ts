import { Image } from "./image";

export class Event {
    constructor(
        public id?: number,
        public name?: string,
        public description?: string,
        public eventType?: string,
        public images: Image[] = [],
        public date?: string
    ) {}
}