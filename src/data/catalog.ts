export type CatalogItem= {
    id?: number,
    name: string,
    value: string,
    category: "Morphs" | "Decals" | "Gears" | "Sounds",
    description?: string,
    image?: string
}

export const catalog: CatalogItem[] = []