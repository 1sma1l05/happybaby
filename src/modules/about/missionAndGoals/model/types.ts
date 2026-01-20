export type MissionAndGoalsType = {
  aboutFund: MissionAndGoalsItemType;
  mission: MissionAndGoalsItemType;
  goals: MissionAndGoalsItemType;
  foundationYear: string;
};

export type MissionAndGoalsItemType = {
  title_ru: string;
  title_en: string;
  description_ru: string;
  description_en: string;
  photos: MissionAndGoalsMedia[];
};

export type MissionAndGoalsMedia = {
  photo: string | undefined;
  order?: number;
};
