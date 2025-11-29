export interface GuideInfo {
  basicGuide: number; // Per day cost
  premiumGuide: number; // Per day cost
  privateGuide: number; // Per day cost
  translationService: number; // Per day cost
  description: string;
}

// Guide pricing based on destination
export const getGuideInfo = (destination: string, isIndianCity: boolean): GuideInfo => {
  if (isIndianCity) {
    // Indian cities - guides in INR
    return {
      basicGuide: 2000, // Basic local guide
      premiumGuide: 5000, // Experienced guide with good English
      privateGuide: 8000, // Private guide with vehicle
      translationService: 1500, // Translation/interpreter service
      description: 'Local guides available in Hindi, English, and regional languages. Premium guides offer better English communication and cultural insights.',
    };
  } else {
    // International cities - guides in USD
    return {
      basicGuide: 50, // Basic local guide
      premiumGuide: 120, // Professional guide
      privateGuide: 200, // Private guide with transportation
      translationService: 80, // Translation/interpreter service
      description: 'Professional local guides available. Premium guides offer in-depth cultural and historical knowledge.',
    };
  }
};

