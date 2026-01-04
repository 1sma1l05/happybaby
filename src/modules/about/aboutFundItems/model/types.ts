export type AboutFundItemsType = {
  aboutFund: AboutFundItemType
  mission: AboutFundItemType
  goals: AboutFundItemType
  foundationYear: string
}

export type AboutFundItemType = {
  title_ru: string
  title_en: string
  description_ru: string
  description_en: string
  photos: string[]
}
