// Components madhyalo manaku unna common code ni separate chesi inko component lo rasi aa common code ni  manam use chesukuntam - HOC

import React, { useState } from "react";

export default function EnhancedCounter(OriginalComponent) {
  const NewComponent = () => {
    const [count, setCount] = useState(0);
    const incrementCount = () => {
      setCount(count + 1);
    };
    return <OriginalComponent incrementCount={incrementCount} count={count} />;
  };
  return NewComponent;
}
