import { useEffect } from 'react';

const usePayWithMonify = () => {
  useEffect(() => {
    const loadMonnifySDK = () => {
      const script = document.createElement('script');
      script.src = 'https://sdk.monnify.com/plugin/monnify.js';
      script.async = true;
      script.onload = () => {
        console.log('Monnify SDK loaded');
      };
      document.body.appendChild(script);
    };

    // Call the function to load the script
    loadMonnifySDK();
  }, []);

  const payWithMonnify = (payload: any) => {
    if (window.MonnifySDK) {
      window.MonnifySDK.initialize(payload);
    } else {
      console.error('Monnify SDK not loaded');
    }
  };
  return payWithMonnify;
};

export default usePayWithMonify;
