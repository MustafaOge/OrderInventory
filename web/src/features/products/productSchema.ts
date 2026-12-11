import { z } from 'zod'

export const productSchema = z.object({
    name: z.string().trim().min(1, 'Boş olamaz').max(150, 'en fazla 150 girilebilir'),
    sku: z.string().trim().min(1, 'Boş olamaz').max(50, 'en fazla 50 girilebilir'),
    price: z.number('lütfen sayı giriniz ').min(1, 'en az 1 olmalı'),
    stockQuantity: z.number('Stok bir sayı olmalı').int('tam sayı olmalı').min(0, 'En az 0 olmalı'),
})

export type ProductFormValues = z.infer<typeof productSchema> // tipi elle yazmıyoruz, schema'dan geliyor
