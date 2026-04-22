// ===== PERFORMANCE MONITORING =====

const reportWebVitals = onPerfEntry => {

  // Ensure callback function exists
  if (onPerfEntry && onPerfEntry instanceof Function) {

    // Dynamically import performance metrics
    import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {

      getCLS(onPerfEntry); // Cumulative Layout Shift
      getFID(onPerfEntry); // First Input Delay
      getFCP(onPerfEntry); // First Contentful Paint
      getLCP(onPerfEntry); // Largest Contentful Paint
      getTTFB(onPerfEntry); // Time To First Byte

    });
  }
};

export default reportWebVitals;
