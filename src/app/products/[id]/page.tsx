import { notFound } from "next/navigation";
import ProductDetails from "@/app/products/[id]/product-details";
import { products } from "@/lib/products";

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) notFound();

  return <ProductDetails product={product}/>;
}
