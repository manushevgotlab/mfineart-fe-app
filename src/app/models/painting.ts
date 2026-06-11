import { Image } from "./image";

export class Painting {
    constructor(
        public id?: number,
        public name?: string,
        public material?: string,
        public description?: string,
        public price?: number,
        public availability?: string,
        public inCollection?: boolean,
        public collectionId?: number,
        public image?: Image,
        public width?: number,
        public height?: number,
        public date?: string
    ) {}
}