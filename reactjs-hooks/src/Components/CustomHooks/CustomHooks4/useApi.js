//srikanth racharla

import React, { useState, useEffect } from "react";

export default function useApi(url) {
  const [data, setUsersData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  // console.log(data);
  const makeApiCall = async (Url) => {
    try {
      setLoading(true);
      setIsError(false);
      let respone = await fetch(url);
      let data = await respone.json();
      setUsersData(data);
      setLoading(false);
    } catch (error) {
      setLoading(false);
      setIsError(true);
      console.log(error);
    }
  };
  useEffect(() => {
    makeApiCall(url);
  }, []);
  return [data, loading, isError];
}
