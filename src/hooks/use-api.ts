import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../lib/api';
import type { OverviewMetrics, CampaignConversion, RevenueDataPoint } from '../lib/types';

// Query keys
export const queryKeys = {
  overview: {
    latest: ['overview', 'latest'] as const,
    all: ['overview', 'all'] as const,
  },
  campaigns: ['campaigns'] as const,
  revenue: ['revenue'] as const,
  health: ['health'] as const,
};

// Overview hooks
export function useLatestOverviewMetrics() {
  return useQuery({
    queryKey: queryKeys.overview.latest,
    queryFn: () => apiClient.getLatestOverviewMetrics(),
    refetchInterval: 30000, // Refetch every 30 seconds
    staleTime: 10000, // Consider data stale after 10 seconds
  });
}

export function useAllOverviewMetrics() {
  return useQuery({
    queryKey: queryKeys.overview.all,
    queryFn: () => apiClient.getAllOverviewMetrics(),
    refetchInterval: 60000, // Refetch every minute
  });
}

export function useCreateOverviewMetrics() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: Omit<OverviewMetrics, 'id' | 'date'>) =>
      apiClient.createOverviewMetrics(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.overview.latest });
      queryClient.invalidateQueries({ queryKey: queryKeys.overview.all });
    },
  });
}

// Campaign hooks
export function useCampaigns() {
  return useQuery({
    queryKey: queryKeys.campaigns,
    queryFn: () => apiClient.getCampaigns(),
    refetchInterval: 30000,
  });
}

export function useCreateCampaign() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: Omit<CampaignConversion, 'id' | 'date'>) =>
      apiClient.createCampaign(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.campaigns });
    },
  });
}

// Revenue hooks
export function useRevenueData() {
  return useQuery({
    queryKey: queryKeys.revenue,
    queryFn: () => apiClient.getRevenueData(),
    refetchInterval: 30000,
  });
}

export function useCreateRevenueDataPoint() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: Omit<RevenueDataPoint, 'id' | 'date'>) =>
      apiClient.createRevenueDataPoint(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.revenue });
    },
  });
}

// Health check hook
export function useHealthCheck() {
  return useQuery({
    queryKey: queryKeys.health,
    queryFn: () => apiClient.healthCheck(),
    refetchInterval: 60000,
  });
}