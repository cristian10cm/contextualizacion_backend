"use client";

import { useParams } from "next/navigation";
import { useState } from "react";

const UserInfoHook = () => {
  const params = useParams();
  const [tab,setTab] = useState<'publications' | 'pets'>('publications')
  const { id } = params;
  return {
    tab, 
    id,
    setTab,
  };
};

export default UserInfoHook;
