import { Suspense } from "react";

import { Product } from "../../components/products";
import { Reviews } from "../../components/reviews";

export default function ProductDetailPage() {
  console.log("Hello")
  return (
    <div>
      <h1>Product detail page</h1>
      <Suspense fallback={<p>Loading product details...</p>}>
        <Product />
      </Suspense>
      <Suspense fallback={<p>Loading reviews...</p>}>
        <Reviews />
      </Suspense>
    </div>
  );
}

/*(alias) const Suspense: ExoticComponent<SuspenseProps>
import Suspense
Lets you display a fallback until its children have finished loading. */