export type ProjectDetailsType = {
    id: number
    title_ru: string | null
    title_en: string | null
    logo: string
    description_ru: string | null
    description_en: string | null
    goals_ru: string | null
    goals_en: string | null
    target_audience_ru: string | null
    target_audience_en: string | null
    start_date: string
    end_date: string
    status: string
    results_ru: string | null
    results_en: string | null
    photo: Photo[]
    video: string[]
    is_document: IsDocument[]
    created_at: string
    updated_at: string
}

export type Photo = {
    id: number
    file: string
    order: number
}

export type IsDocument = {
    id: number
    file: string
    order: number
}