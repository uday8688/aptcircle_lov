import { Badge } from '@/components/ui/badge';
import { getStatusColor } from '@/utils/helpers';

interface StatusBadgeProps {
  status: string;
  variant?: 'default' | 'secondary' | 'destructive' | 'outline';
}

export const StatusBadge = ({ status, variant = 'secondary' }: StatusBadgeProps) => {
  return (
    <Badge className={getStatusColor(status)} variant={variant}>
      {status.replace('_', ' ').toUpperCase()}
    </Badge>
  );
};