import { createStorefrontApiClient } from "@shopify/storefront-api-client";

const domain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN!;
const accessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN!;

export const shopifyClient = createStorefrontApiClient({
  storeDomain: `https://${domain}`,
  apiVersion: "2025-04",
  publicAccessToken: accessToken,
});

const CREATE_CART_MUTATION = `
  mutation cartCreate($variantId: ID!, $quantity: Int!) {
    cartCreate(input: {
      lines: [{ merchandiseId: $variantId, quantity: $quantity }]
    }) {
      cart {
        id
        checkoutUrl
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export async function createCheckout(variantId: string, quantity: number = 1) {
  const { data, errors } = await shopifyClient.request(CREATE_CART_MUTATION, {
    variables: { variantId, quantity },
  });

  if (errors) {
    throw new Error(errors.message || "Erro ao criar checkout");
  }

  const { cart, userErrors } = data.cartCreate;

  if (userErrors.length > 0) {
    throw new Error(userErrors[0].message);
  }

  return cart.checkoutUrl as string;
}
