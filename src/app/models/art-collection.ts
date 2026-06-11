import { Image } from "./image";
import { Painting } from "./painting";

export class ArtCollection {
    constructor(
        public id?: number,
        public name?: string,
        public description?: string,
        public date?: string,
        public thumbnail?: Image,
        public paintings: Painting[] = []
    ) {}
}