export type GalleryDetailsType = {
    id: number
    slug: string
    title_ru: string | null
    title_en: string | null
    description_ru: string | null
    description_en: string | null
    year: number
    cover: string
    order: number
    formatted_date: string
    media_assets: GalleryDetailsItemType[]
}

export type GalleryDetailsItemType = {
    id: number
    title_ru: string | null
    title_en: string | null
    caption_ru: string | null
    caption_en: string | null
    media_type: string
    external_url: string
    external_id: string
    storage: string
    file: string
    preview: any
    is_visible: boolean
    order: number
    formatted_date: string
}
