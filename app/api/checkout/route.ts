import { NextResponse } from "next/server";
import { createCheckout } from "@/lib/shopify";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const variantId =
      body.variantId || process.env.SHOPIFY_PRODUCT_VARIANT_ID;
    const quantity = body.quantity || 1;

    if (!variantId) {
      return NextResponse.json(
        { error: "Variant ID do produto nao configurado" },
        { status: 400 }
      );
    }

    const checkoutUrl = await createCheckout(variantId, quantity);

    return NextResponse.json({ checkoutUrl });
  } catch (error) {
    console.error("Erro no checkout:", error);
    return NextResponse.json(
      { error: "Erro ao criar checkout" },
      { status: 500 }
    );
  }
}
