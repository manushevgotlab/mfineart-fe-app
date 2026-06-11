import { ArtCollection } from "../../models/art-collection";
import { Event } from "../../models/event";
import { Image } from "../../models/image";
import { Painting } from "../../models/painting";

export class DummyData {
    
    static getDummyCollections(): ArtCollection[] {
        return [
            new ArtCollection(1, '2024', 'Paintings from 2024.', '2024', {url: '/assets/dummy/collections/rubys-legacy.jpg', isThumbnail: true}),
            new ArtCollection(2, 'Far from the warmth', 'Works of art combined by the idea of wandering and keeping the flame within.', '2022-2024',
            {url: '/assets/dummy/collections/far-from-the-warmth-thumbnail.jpg', isThumbnail: true}, DummyData.getDummyPaintings()),
            new ArtCollection(3, 'Inspired from fashion', 'Description - .', '2024-present', {url: '/assets/dummy/paintings/far-from-the-warmth/2.jpg', isThumbnail: true}),
            new ArtCollection(4, 'Baroque', 'Dramatic and expressive Baroque art.', '1600-1750', {url: '/assets/dummy/collections/dummy-collection-1.jpg', isThumbnail: true}),
            new ArtCollection(5, 'Surrealism', 'Art from the Surrealist movement.', '1920s-1950s', {url: '/assets/dummy/collections/dummy-collection-2.jpg', isThumbnail: true}),
            new ArtCollection(2, 'Far from the warmth', 'Works of art combined by the idea of wandering and keeping the flame within.', '2022-2024',
            {url: '/assets/dummy/collections/far-from-the-warmth-thumbnail.jpg', isThumbnail: true}, DummyData.getDummyPaintings()),
            new ArtCollection(3, 'Inspired from fashion', 'Description - .', '2024-present', {url: '/assets/dummy/collections/inspired-by-dior.JPG', isThumbnail: true}),
            new ArtCollection(4, 'Baroque', 'Dramatic and expressive Baroque art.', '1600-1750', {url: '/assets/dummy/collections/dummy-collection-1.jpg', isThumbnail: true}),
            new ArtCollection(5, 'Surrealism', 'Art from the Surrealist movement.', '1920s-1950s', {url: '/assets/dummy/collections/dummy-collection-2.jpg', isThumbnail: true})
        ];
    }

    static getDummyPaintings(): Painting[] {
        return [
            new Painting(0,'Painting 0','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/0.jpg', isThumbnail: true},70,80,'2023'),
            new Painting(1,'Painting 1','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/1.jpg', isThumbnail: true},60,50,'2023'),
            new Painting(2,'Painting 2','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/2.jpg', isThumbnail: true},50,70,'2023'),
            new Painting(3,'Painting 3','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/3.jpg', isThumbnail: true},100,100,'2023'),
            new Painting(4,'Painting 4','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/4.jpg', isThumbnail: true},100,100,'2023'),
            new Painting(5,'Painting 5','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/5.jpg', isThumbnail: true},100,100,'2023'),
            new Painting(6,'Painting 6','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/1.JPG', isThumbnail: true},100,100,'2023'),
            new Painting(7,'Painting 7','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/7.jpg', isThumbnail: true},100,100,'2023'),
            new Painting(8,'Painting 8','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/8.jpg', isThumbnail: true},100,100,'2023'),
            new Painting(9,'Painting 9','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/9.jpg', isThumbnail: true},100,100,'2023'),
            new Painting(10,'Painting 10','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/10.jpg', isThumbnail: true},100,100,'2023'),
            new Painting(11,'Painting 11','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/11.jpg', isThumbnail: true},100,100,'2023'),
            new Painting(12,'Painting 12','Oil on canvas','A painting expressing the warmth of the past.',800,'Available',true,2,{url: '/assets/dummy/paintings/far-from-the-warmth/12.jpg', isThumbnail: true},100,100,'2023'),
        ];
    }

    static getDummyEvents(): Event[] {
        return [
            new Event(1, 'Art Exhibition', 'An exhibition showcasing local artists.', 'Exhibition', 
            [{url: '/assets/dummy/paintings/far-from-the-warmth/0.jpg', isThumbnail: true},
            {url: '/assets/dummy/paintings/far-from-the-warmth/1.jpg', isThumbnail: false},
            {url: '/assets/dummy/paintings/far-from-the-warmth/2.jpg', isThumbnail: false}], '2023-10-15'),
            new Event(2, 'Sculpture Workshop', 'Hands-on workshop on modern sculpture techniques.', 'Workshop', 
            [{url: '/assets/dummy/paintings/far-from-the-warmth/0.jpg', isThumbnail: false},
            {url: '/assets/dummy/paintings/far-from-the-warmth/2.jpg', isThumbnail: false},
            {url: '/assets/dummy/paintings/far-from-the-warmth/2.jpg', isThumbnail: true}], '2023-11-10'),
            new Event(3, 'Photography Seminar', 'A seminar on the art of photography in urban spaces.', 'Seminar', 
            [{url: '/assets/dummy/paintings/far-from-the-warmth/4.jpg', isThumbnail: false},
            {url: '/assets/dummy/paintings/far-from-the-warmth/1.jpg', isThumbnail: true},
            {url: '/assets/dummy/paintings/far-from-the-warmth/2.jpg', isThumbnail: false}], '2024-01-20'),
            new Event(4, 'Art Fair', 'Annual art fair with vendors from all over the country.', 'Fair', 
            [{url: '/assets/dummy/paintings/far-from-the-warmth/3.jpg', isThumbnail: false},
            {url: '/assets/dummy/paintings/far-from-the-warmth/1.jpg', isThumbnail: false},
            {url: '/assets/dummy/paintings/far-from-the-warmth/4.jpg', isThumbnail: true}], '2024-05-05'),
            new Event(5, 'Digital Art Talk', 'Discussion on the impact of digital tools in art creation.', 'Talk', 
            [{url: '/assets/dummy/paintings/far-from-the-warmth/2.jpg', isThumbnail: true},
            {url: '/assets/dummy/paintings/far-from-the-warmth/6.jpg', isThumbnail: false},
            {url: '/assets/dummy/paintings/far-from-the-warmth/5.jpg', isThumbnail: false}], '2024-08-12')
        ];
    }


}