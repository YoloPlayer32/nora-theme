import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { shopifyGraphQLClient } from "./shopify-graphql";
import { createOrder, getOrderById, getOrderItems, getOrdersByEmail } from "./db-orders";
import { z } from "zod";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  shopify: router({
    testConnection: publicProcedure.query(async () => {
      const isConnected = await shopifyGraphQLClient.testConnection();
      return { isConnected };
    }),
    getProducts: publicProcedure.query(async () => {
      const products = await shopifyGraphQLClient.getProducts();
      return { products };
    }),
  }),

  orders: router({
    create: publicProcedure
      .input(z.object({
        email: z.string().email(),
        firstName: z.string(),
        lastName: z.string(),
        phone: z.string().optional(),
        shippingAddress: z.string(),
        shippingCity: z.string(),
        shippingPostalCode: z.string(),
        shippingCountry: z.string(),
        shippingMethod: z.string(),
        shippingCost: z.number(),
        subtotal: z.number(),
        tax: z.number().default(0),
        total: z.number(),
        paymentMethod: z.string(),
        items: z.array(z.object({
          productId: z.string(),
          productName: z.string(),
          productHandle: z.string().optional(),
          quantity: z.number(),
          price: z.number(),
          total: z.number(),
          color: z.string().optional(),
          size: z.string().optional(),
        })),
      }))
      .mutation(async ({ input }) => {
        const order = await createOrder(
          {
            email: input.email,
            firstName: input.firstName,
            lastName: input.lastName,
            phone: input.phone,
            shippingAddress: input.shippingAddress,
            shippingCity: input.shippingCity,
            shippingPostalCode: input.shippingPostalCode,
            shippingCountry: input.shippingCountry,
            shippingMethod: input.shippingMethod,
            shippingCost: input.shippingCost,
            subtotal: input.subtotal,
            tax: input.tax,
            total: input.total,
            paymentMethod: input.paymentMethod,
            paymentStatus: "pending",
            status: "pending",
          },
          input.items as any
        );
        return order;
      }),

    getById: publicProcedure
      .input(z.object({ orderId: z.number() }))
      .query(async ({ input }) => {
        const order = await getOrderById(input.orderId);
        const items = order ? await getOrderItems(input.orderId) : [];
        return { order, items };
      }),

    getByEmail: publicProcedure
      .input(z.object({ email: z.string().email() }))
      .query(async ({ input }) => {
        const orders = await getOrdersByEmail(input.email);
        return { orders };
      }),
  }),
});

export type AppRouter = typeof appRouter;
