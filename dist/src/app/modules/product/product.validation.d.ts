import { z } from "zod";
export declare const CreateProductZodSchema: z.ZodObject<{
    title: z.ZodString;
    description: z.ZodString;
    price: z.ZodOptional<z.ZodNumber>;
    stock: z.ZodOptional<z.ZodNumber>;
    category: z.ZodOptional<z.ZodString>;
    slug: z.ZodOptional<z.ZodString>;
    newproduct: z.ZodOptional<z.ZodBoolean>;
    images: z.ZodOptional<z.ZodArray<z.ZodString>>;
    brand: z.ZodOptional<z.ZodString>;
    sku: z.ZodOptional<z.ZodString>;
    tags: z.ZodOptional<z.ZodArray<z.ZodString>>;
    createdAt: z.ZodDefault<z.ZodDate>;
    updatedAt: z.ZodDefault<z.ZodDate>;
    isActive: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
//# sourceMappingURL=product.validation.d.ts.map