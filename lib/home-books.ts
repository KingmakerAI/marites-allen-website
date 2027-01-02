import books from "@/data/home-books-2027.json";

export type HomeBookLink = { region: string; href: string };

export type HomeBooksCopy = {
  heading: string;
  intro: string;
  books: Array<{
    id: string;
    name: string;
    image: string;
    alt: string;
    buy: HomeBookLink[];
  }>;
  guides: {
    name: string;
    note: string;
    collections: HomeBookLink[];
    signs: Array<{ id: string; label: string; image: string; href: string }>;
  };
};

export function homeBooks2027(): HomeBooksCopy {
  return books as HomeBooksCopy;
}
