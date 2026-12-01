export type Category = 'historia' | 'turismo' | 'memoria-local';

export interface Content {
  id: string;
  title: string;
  category: Category;
  summary: string;
  body: string[];
  demo: boolean;
  image: {
    src: string;
    alt: string;
    author: string;
    authorization: string;
    fit?: 'cover' | 'contain';
    historical?: boolean;
    // Número do parágrafo (começando em 1) após o qual a foto aparece no relato.
    afterParagraph?: number;
    sectionTitle?: string;
    caption?: string;
  } | null;
  gallery?: NonNullable<Content['image']>[];
  author: string | null;
  sources: string[];
  location: {
    label: string;
    coordinates: { lat: number; lng: number } | null;
    verified: boolean;
    public: boolean;
    mapsUrl?: string;
    mapsLabel?: string;
  };
  visitInfo: string | null;
}
