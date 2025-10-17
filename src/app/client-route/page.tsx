"use client"

import { useTheme } from "@/components/theme-provider";

 import Slider from "react-slick";
 import "slick-carousel/slick/slick.css";
 import "slick-carousel/slick/slick-theme.css";

 import { clientSideFunction } from "@/utils/client-utils";




export default function ClientRoutePage() {
    const theme = useTheme();
    const result = clientSideFunction()
   
  return (

    <>
        <h1 style={{color: theme.colors.secondary}}> Client router page</h1>
        <p>{result}</p>
        </>
  )
}
