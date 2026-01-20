export type PublicationDetailsType = {
    id: number
    cover: string
    title_ru: string | null
    title_en: string | null
    slug: string
    media: MediaType[]
    formatted_date: string
    content_ru: string | null
    content_en: string | null
}

export interface MediaType {
    type: string
    url?: string
}