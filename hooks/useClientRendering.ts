import { useState, useEffect } from 'react';

const useClientRendering = (isUseEffectDisable?: boolean) => {
  const [isRenderingOnClient, setIsRenderingOnClient] = useState(false);

  useEffect(() => {
    if (!isUseEffectDisable) {
      setIsRenderingOnClient(true);
    }
  }, [isUseEffectDisable]);

  return isRenderingOnClient;
};

export default useClientRendering;