import { useEffect } from 'react';
import { getSEOConfig, updateSEO, SEOConfig } from '@/lib/seo';

export const useSEO = (page: string, customConfig?: Partial<SEOConfig>) => {
  useEffect(() => {
    const config = getSEOConfig(page);
    const finalConfig = customConfig ? { ...config, ...customConfig } : config;
    updateSEO(finalConfig);
  }, [page, customConfig]);
};