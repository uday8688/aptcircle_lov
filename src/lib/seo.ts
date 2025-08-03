// SEO configuration for all pages
export interface SEOConfig {
  title: string;
  description: string;
  keywords: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export const seoConfig: Record<string, SEOConfig> = {
  home: {
    title: "AptCircle - Smart Apartment Management Platform | Rent, Maintenance & Community",
    description: "Streamline apartment living with AptCircle. Pay rent online, report maintenance, manage utilities & connect with neighbors. India's #1 apartment management app.",
    keywords: "apartment management, rent payment, maintenance requests, community platform, property management, India apartments, tenant portal",
    ogTitle: "AptCircle - Smart Apartment Management for Modern Communities",
    ogDescription: "Join thousands of residents using AptCircle for seamless apartment living. Pay rent, report issues, and connect with your community.",
    ogImage: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg"
  },
  
  backgroundVerification: {
    title: "Background Verification - Secure Document Verification | AptCircle",
    description: "Secure background verification for tenants & service providers. Upload documents, track verification status & ensure community safety with AptCircle.",
    keywords: "background verification, document verification, tenant screening, security check, KYC verification, apartment safety",
    ogTitle: "Secure Background Verification - AptCircle",
    ogDescription: "Bank-level security for document verification. Ensure your apartment community's safety with our comprehensive screening process."
  },

  leaseExtension: {
    title: "Lease Extension Requests - 60-90 Day Extensions | AptCircle",
    description: "Request lease extensions online. Flexible 60-90 day extensions with transparent pricing. Quick approval process for apartment lease renewals.",
    keywords: "lease extension, apartment lease renewal, short term extension, rental agreement extension, lease modification",
    ogTitle: "Flexible Lease Extensions - AptCircle",
    ogDescription: "Need more time? Request 60-90 day lease extensions with transparent pricing and quick approval process."
  },

  utilityPayments: {
    title: "Utility Bill Payments - Electricity, Water & Gas Bills | AptCircle",
    description: "Pay electricity, water & gas bills online. Track usage, set reminders & manage all utility payments in one place. BESCOM, BWSSB supported.",
    keywords: "utility bill payment, electricity bill, water bill, gas bill, BESCOM payment, BWSSB payment, utility management",
    ogTitle: "All-in-One Utility Bill Management - AptCircle",
    ogDescription: "Manage all your utility bills in one place. Pay electricity, water & gas bills with usage tracking and smart reminders."
  },

  serviceProviderManagement: {
    title: "Service Provider Management - Security, Housekeeping & More | AptCircle",
    description: "Manage apartment service providers. Hire verified security guards, housekeeping staff, cooks & maintenance workers. Background checked professionals.",
    keywords: "service provider management, security guard hiring, housekeeping services, cook services, apartment staff, verified professionals",
    ogTitle: "Verified Service Providers - AptCircle",
    ogDescription: "Access verified security guards, housekeeping staff, and maintenance professionals for your apartment community."
  },

  watchmanVisitorApproval: {
    title: "Smart Visitor & Delivery Management - Digital Approval System | AptCircle",
    description: "Digital visitor approval system. Pre-approve guests, manage deliveries & enhance apartment security with smart visitor management.",
    keywords: "visitor management, delivery approval, apartment security, guest approval, digital visitor system, smart access control",
    ogTitle: "Smart Visitor Management - AptCircle",
    ogDescription: "Streamline visitor approvals and delivery management with our digital security system for modern apartments."
  },

  communityEvents: {
    title: "Community Events & Announcements - Apartment Social Hub | AptCircle",
    description: "Discover community events, festivals & announcements. Connect with neighbors, join activities & build stronger apartment communities.",
    keywords: "community events, apartment announcements, neighbor networking, community activities, apartment social platform",
    ogTitle: "Community Events & Networking - AptCircle",
    ogDescription: "Stay connected with your apartment community. Discover events, announcements and connect with your neighbors."
  },

  maidCookServices: {
    title: "Maid & Cook Services - Verified Domestic Help | AptCircle",
    description: "Find verified maids, cooks & domestic help. Background checked professionals for apartment communities. Reliable household services.",
    keywords: "maid services, cook services, domestic help, household staff, verified maids, apartment cleaning services",
    ogTitle: "Verified Maid & Cook Services - AptCircle",
    ogDescription: "Connect with verified and background-checked maids, cooks and domestic help for your apartment community."
  },

  feedback: {
    title: "Feedback & Reviews - Rate Services & Share Experience | AptCircle",
    description: "Share feedback, rate services & help improve apartment living. Review maintenance, service providers & community features.",
    keywords: "apartment feedback, service reviews, maintenance ratings, community feedback, apartment management reviews",
    ogTitle: "Community Feedback & Reviews - AptCircle",
    ogDescription: "Share your experience and help improve apartment living for everyone. Rate services and provide valuable feedback."
  },

  login: {
    title: "Login - Access Your AptCircle Account | Apartment Management Portal",
    description: "Login to your AptCircle account. Access rent payments, maintenance requests, community features & apartment management tools.",
    keywords: "apartment login, tenant portal, property management login, AptCircle account access",
    ogTitle: "Login to AptCircle - Apartment Management Portal",
    ogDescription: "Access your apartment management dashboard. Pay rent, report issues and connect with your community."
  },

  signup: {
    title: "Sign Up - Join AptCircle Apartment Community | Free Registration",
    description: "Join AptCircle for free. Register as tenant, owner, admin or service provider. Start managing your apartment life efficiently today.",
    keywords: "apartment registration, tenant signup, property owner registration, apartment management signup",
    ogTitle: "Join AptCircle - Free Apartment Management Platform",
    ogDescription: "Register for free and transform your apartment living experience. Join thousands of satisfied users across India."
  },

  contact: {
    title: "Contact Us - AptCircle Support & Customer Service",
    description: "Get help with AptCircle. Contact our support team for apartment management assistance, technical support & general inquiries.",
    keywords: "AptCircle contact, apartment management support, customer service, technical help",
    ogTitle: "Contact AptCircle Support",
    ogDescription: "Need help? Our support team is here to assist with all your apartment management needs."
  },

  tenantDashboard: {
    title: "Tenant Dashboard - Rent, Maintenance & Community | AptCircle",
    description: "Tenant portal for rent payments, maintenance requests & community features. Manage your apartment life efficiently with AptCircle.",
    keywords: "tenant dashboard, rent payment portal, maintenance requests, apartment tenant portal",
    ogTitle: "Tenant Dashboard - AptCircle",
    ogDescription: "Your complete apartment management dashboard. Pay rent, report issues and stay connected with your community."
  },

  ownerDashboard: {
    title: "Owner Dashboard - Property Management & Analytics | AptCircle",
    description: "Property owner dashboard for managing apartments, tracking revenue, monitoring occupancy & overseeing maintenance requests.",
    keywords: "property owner dashboard, apartment management, rental income tracking, property analytics",
    ogTitle: "Property Owner Dashboard - AptCircle",
    ogDescription: "Comprehensive property management dashboard. Track revenue, manage tenants and monitor your apartment investments."
  },

  adminDashboard: {
    title: "Admin Dashboard - System Management & Analytics | AptCircle",
    description: "Administrator dashboard for platform management, user oversight, system analytics & comprehensive apartment community control.",
    keywords: "admin dashboard, system management, platform analytics, apartment administration",
    ogTitle: "Admin Dashboard - AptCircle",
    ogDescription: "Complete platform management dashboard. Oversee users, properties and system performance."
  },

  vendorDashboard: {
    title: "Service Provider Dashboard - Job Management & Earnings | AptCircle",
    description: "Service provider portal for managing jobs, tracking earnings, scheduling appointments & building customer relationships.",
    keywords: "service provider dashboard, job management, vendor portal, maintenance provider platform",
    ogTitle: "Service Provider Dashboard - AptCircle",
    ogDescription: "Manage your service business efficiently. Track jobs, earnings and build lasting customer relationships."
  }
};

// Helper function to get SEO config for a page
export const getSEOConfig = (page: string): SEOConfig => {
  return seoConfig[page] || seoConfig.home;
};

// Helper function to update document head with SEO data
export const updateSEO = (config: SEOConfig) => {
  // Update title
  document.title = config.title;
  
  // Update meta description
  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute('content', config.description);
  } else {
    const meta = document.createElement('meta');
    meta.name = 'description';
    meta.content = config.description;
    document.head.appendChild(meta);
  }
  
  // Update meta keywords
  const metaKeywords = document.querySelector('meta[name="keywords"]');
  if (metaKeywords) {
    metaKeywords.setAttribute('content', config.keywords);
  } else {
    const meta = document.createElement('meta');
    meta.name = 'keywords';
    meta.content = config.keywords;
    document.head.appendChild(meta);
  }
  
  // Update Open Graph tags
  const updateOGTag = (property: string, content: string) => {
    const ogTag = document.querySelector(`meta[property="${property}"]`);
    if (ogTag) {
      ogTag.setAttribute('content', content);
    } else {
      const meta = document.createElement('meta');
      meta.setAttribute('property', property);
      meta.content = content;
      document.head.appendChild(meta);
    }
  };
  
  updateOGTag('og:title', config.ogTitle || config.title);
  updateOGTag('og:description', config.ogDescription || config.description);
  if (config.ogImage) {
    updateOGTag('og:image', config.ogImage);
  }
  
  // Update Twitter Card tags
  const updateTwitterTag = (name: string, content: string) => {
    const twitterTag = document.querySelector(`meta[name="${name}"]`);
    if (twitterTag) {
      twitterTag.setAttribute('content', content);
    } else {
      const meta = document.createElement('meta');
      meta.name = name;
      meta.content = content;
      document.head.appendChild(meta);
    }
  };
  
  updateTwitterTag('twitter:title', config.ogTitle || config.title);
  updateTwitterTag('twitter:description', config.ogDescription || config.description);
  if (config.ogImage) {
    updateTwitterTag('twitter:image', config.ogImage);
  }
};