export const dynamicParams = false;

export async function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

//The number of sub routes depends on the number of elements in the array.

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <h1>Product {id} details at {new Date().toLocaleTimeString()}</h1>;
}


//dynamicParams controls what happens when a dynamic segment that was not generated
//with generateStaticParams()

//true- Nextjs will statically render pages on demand for any dynamic segments 
//not included in generateStaticParams()

//false: Nextjs will return a 404 error for any dynamic segments not included in 
//our pre-rendered list