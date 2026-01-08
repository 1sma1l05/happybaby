export type SocialMediaLinkType = {
  id: number;
  kind: Kind;
  url: string;
  order: number;
};

export type Kind = {
  id: number;
  title: string;
  icon: string;
};
