import React, { useEffect } from "react";

export default function usePageTitle(count) {
  useEffect(() => {
    document.title = `COUNT : ${count}`;
  }, [count]);

  return usePageTitle;
}
