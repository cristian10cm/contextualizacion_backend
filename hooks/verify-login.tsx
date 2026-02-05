'use client'
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const VerifySesion = () => {
  const [showSideBar,setShowSideBar] = useState<boolean>(true)
  const url = usePathname();
  const validateUrl = ()=>{
    if(url.includes('login')){
        setShowSideBar(false)
    }else{
        setShowSideBar(true)
    }
  }
  useEffect(() => {
    validateUrl()
  }, [url]);
  return {showSideBar}
};
