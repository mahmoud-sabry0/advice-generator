import React, { useEffect, useState } from 'react'

export default function HomeHook() {
      const [advice, setAdvice] = useState("");
  const [adviceId, setAdviceId] = useState(null);

  const fetchAdvice = async () => {
    const resp = await fetch("https://api.adviceslip.com/advice");
    const data = await resp.json();
    setAdvice(data.slip.advice);
    setAdviceId(data.slip.id);
  };

  useEffect(() => {
    fetchAdvice();
  }, []);
  return [advice,adviceId,fetchAdvice]
}
