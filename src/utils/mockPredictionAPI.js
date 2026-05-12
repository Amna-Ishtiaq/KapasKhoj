/**
 * Mock Prediction API for Cotton Yield
 * Simulates an ensemble model of ANN and SVM
 */

export const predictYield = async (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Extract data to simulate logic
      const {
        location, variety, minTemp, maxTemp, rainfall,
        soilTexture, pawc, ph, ec, organicCarbon,
        irrigation, ndviValues
      } = data;

      // Base yield
      let simulatedYield = 3000; 
      let confidence = 85;

      // 1. Irrigation impact (highest impact)
      if (irrigation === '100') {
        simulatedYield += 800;
        confidence += 5;
      } else if (irrigation === '75') {
        simulatedYield += 300;
      } else if (irrigation === '50') {
        simulatedYield -= 500;
        confidence -= 5;
      } else if (irrigation === '25') {
        simulatedYield -= 1200;
        confidence -= 10;
      }

      // 2. Weather impact (simplified)
      const meanTemp = (parseFloat(minTemp) + parseFloat(maxTemp)) / 2;
      if (meanTemp > 35) simulatedYield -= 200; // Heat stress
      if (meanTemp >= 25 && meanTemp <= 32) simulatedYield += 300; // Optimal temp

      const rain = parseFloat(rainfall);
      if (rain < 100 && irrigation !== '100') simulatedYield -= 300; // Drought
      if (rain > 400) simulatedYield -= 200; // Waterlogging

      // 3. Soil health impact
      const soilPh = parseFloat(ph);
      if (soilPh >= 6.0 && soilPh <= 7.5) simulatedYield += 200; // Optimal pH
      else if (soilPh > 8.5) simulatedYield -= 400; // High salinity

      const orgCarbon = parseFloat(organicCarbon);
      if (orgCarbon > 0.8) simulatedYield += 250;
      
      // 4. NDVI trajectory (simulating plant health)
      const avgNdvi = ndviValues ? ndviValues.reduce((a, b) => parseFloat(a || 0) + parseFloat(b || 0), 0) / 8 : 0.6;
      if (avgNdvi > 0.75) simulatedYield += 500;
      else if (avgNdvi < 0.5) simulatedYield -= 600;

      // Random noise to simulate ML variability and ANN/SVM ensemble difference
      const noise = Math.floor(Math.random() * 400) - 200; // -200 to +200
      simulatedYield += noise;

      // Add a bit of random confidence noise
      confidence += Math.floor(Math.random() * 5) - 2;

      // Bound results
      if (simulatedYield < 500) simulatedYield = 500;
      if (simulatedYield > 5000) simulatedYield = 5000;
      if (confidence > 98) confidence = 98;
      if (confidence < 60) confidence = 60;

      // Simulating ANN vs SVM 
      const annYield = simulatedYield + Math.floor(Math.random() * 100);
      const svmYield = simulatedYield - Math.floor(Math.random() * 100);
      const finalEnsembleYield = Math.round((annYield + svmYield) / 2);

      // Interpret result
      let performance = 'Medium';
      if (finalEnsembleYield > 3500) performance = 'High';
      else if (finalEnsembleYield < 2000) performance = 'Low';

      resolve({
        success: true,
        yield: finalEnsembleYield,
        performance,
        confidence,
        annPrediction: annYield,
        svmPrediction: svmYield,
        timestamp: new Date().toISOString(),
      });
    }, 2500); // Simulate network/processing delay (2.5 seconds)
  });
};
