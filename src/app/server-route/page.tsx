
import ImageSlider from "@/components/ImageSlider";
import { serverSideFunction } from "@/utils/server-utils";
import { clientSideFunction } from "@/utils/client-utils";

export default function ServerRoutePage() {
  const result = serverSideFunction();
  const result1 = clientSideFunction()
  return (
    <>
      <h1>Server Route {result}</h1>
      <p>{result1}</p>
      <ImageSlider />
    </>
  );
}


//Server-only code refers to code that runs exclusively on the server, 
// not in the client (browser or frontend).