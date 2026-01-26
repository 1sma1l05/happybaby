export type HeroType = {
  id: number;
  logo: string;
  media_item: string;
  title_ru: string | null;
  title_en: string | null;
  subtitle_ru: string | null;
  subtitle_en: string | null;
  note_ru?: string | null;
  note_en?: string | null;
};

export type HeroItemType = {
  number: string;
  text: string;
};
