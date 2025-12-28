import { useState, useEffect,useCallback } from "react";
export const usefetch = (url) => {
  const [data,setData]=useState(null)
  const [loading,setLoading]=useState(true)
  const [error,setError]=useState(null)

  const fetchData = useCallback(async ()=>{
    setLoading(true);
    try {
      const res=await fetch(url);
      if(!res.ok){
        throw Error(`ERROR : ${res.status} , ${res.statusText}`);
      }
      const result= await res.json();
      setData(result)
      setError(null)
    } catch (err) {
      setError(err.massage)
    }finally{
      setLoading(false)
    }
  },[url])

  useEffect(()=>{fetchData()},[fetchData])
  return (
    {data,loading,error}
  )
}