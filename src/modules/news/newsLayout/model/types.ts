export type NewsType = {
    count: number
    next: string | number
    previous: string | number
    results: NewsItemType[]
}

export type NewsItemType = {
    id: number
    cover: string
    title_ru: string | null
    title_en: string | null
    short_description_ru: string | null
    short_description_en: string | null
    formatted_date: string
    slug: string
}


