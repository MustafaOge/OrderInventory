import { z } from 'zod'

export const productSchema = z.object({
    name: z.string().trim().min(1, 'Boş olamaz').max(150, 'En fazla 150 girilebilir'),
    sku: z.string().trim().min(1, 'Boş olamaz').max(50, 'En fazla 50 girilebilir'),
    price: z.number('Lütfen sayı giriniz ').min(1, 'En az 1 olmalı'),
    stockQuantity: z.number('Stok bir sayı olmalı').int('Tam sayı olmalı').min(0, 'En az 0 olmalı'),
})

export type ProductFormValues = z.infer<typeof productSchema> // tipi elle yazmıyoruz, schema'dan geliyor
