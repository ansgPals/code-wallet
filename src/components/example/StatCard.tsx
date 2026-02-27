import styled from "@emotion/styled";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: {
    value: number;
    isPositive: boolean;
  };
  icon?: React.ReactNode;
  color?: 'primary' | 'success' | 'warning' | 'danger';
}

export default function StatCard({ title, value, change, icon, color = 'primary' }: StatCardProps) {
  return (
    <StyledStatCard color={color}>
      <StyledCardHeader>
        <StyledTitle>{title}</StyledTitle>
        {icon && <StyledIcon>{icon}</StyledIcon>}
      </StyledCardHeader>
      <StyledValue>{value}</StyledValue>
      {change && (
        <StyledChange isPositive={change.isPositive}>
          {change.isPositive ? '+' : ''}{change.value}%
        </StyledChange>
      )}
    </StyledStatCard>
  );
}

const StyledStatCard = styled.div<{ color: string }>`
  background: ${(props) => props.theme.colors.white};
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border-left: 4px solid ${(props) => {
    switch (props.color) {
      case 'success': return '#10B981';
      case 'warning': return '#F59E0B';
      case 'danger': return '#EF4444';
      default: return '#3B82F6';
    }
  }};
`;

const StyledCardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
`;

const StyledTitle = styled.h3`
  font-size: 14px;
  font-weight: 500;
  color: ${(props) => props.theme.colors.neutrals600};
  margin: 0;
`;

const StyledIcon = styled.div`
  font-size: 20px;
  color: ${(props) => props.theme.colors.neutrals500};
`;

const StyledValue = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: ${(props) => props.theme.colors.neutrals800};
  margin-bottom: 8px;
`;

const StyledChange = styled.div<{ isPositive: boolean }>`
  font-size: 12px;
  font-weight: 500;
  color: ${(props) => props.isPositive ? '#10B981' : '#EF4444'};
`;

