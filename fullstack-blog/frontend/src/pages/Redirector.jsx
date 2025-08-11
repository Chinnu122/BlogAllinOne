import { useParams, useEffect } from 'react'

export default function Redirector(){
  const { code } = useParams();
  useEffect(()=>{
    window.location.href = `http://localhost:4000/s/${code}`;
  },[code]);
  return <div>Redirecting...</div>
}
