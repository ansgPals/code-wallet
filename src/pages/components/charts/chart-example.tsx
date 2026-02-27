import styled from "@emotion/styled";

import { columnBoxStyles } from "@/styles/modules";
import BarChart from "@/components/example/chart/BarChart";
import DonutChart from "@/components/example/chart/DonutChart";
import GaugeChart from "@/components/example/chart/GaugeChart";
import LineChart from "@/components/example/chart/LineChart";
import PieChart from "@/components/example/chart/PieChart";
import AreaChart from "@/components/example/chart/AreaChart";
import StatCard from "@/components/example/StatCard";
import { mockChartData } from "@/data/mockData";

export default function ChartExamplePage() {
  // 목업데이터로 그린 데시보드 표
  return (
    <StyledDashboardPage>
      <StyledDashboard>
        <StyledHeader>
          <h1>대시보드</h1>
          <p>실시간 데이터 분석 및 모니터링</p>
        </StyledHeader>

        {/* 통계 카드 섹션 */}
        <StyledStatsGrid>
          <StatCard
            title="현재 사용자"
            value={mockChartData.realTimeData.currentUsers.toLocaleString()}
            change={{ value: 12.5, isPositive: true }}
            color="primary"
          />
          <StatCard
            title="총 매출"
            value={`₩${mockChartData.realTimeData.totalRevenue.toLocaleString()}`}
            change={{ value: 8.2, isPositive: true }}
            color="success"
          />
          <StatCard
            title="전환율"
            value={`${mockChartData.realTimeData.conversionRate}%`}
            change={{ value: -2.1, isPositive: false }}
            color="warning"
          />
          <StatCard
            title="이탈률"
            value={`${mockChartData.realTimeData.bounceRate}%`}
            change={{ value: 5.3, isPositive: false }}
            color="danger"
          />
        </StyledStatsGrid>

        {/* 차트 그리드 */}
        <StyledChartsGrid>
          {/* 매출 데이터 - 막대 차트 */}
          <StyledChartContainer>
            <BarChart
              height={300}
              data={mockChartData.salesData}
              title="월별 매출 비교"
            />
          </StyledChartContainer>

          {/* 사용자 증가 추이 - 선 차트 */}
          <StyledChartContainer>
            <LineChart
              height={300}
              data={mockChartData.userGrowthData}
              title="사용자 증가 추이"
            />
          </StyledChartContainer>

          {/* 지역별 매출 - 원형 차트 */}
          <StyledChartContainer>
            <PieChart
              dataList={mockChartData.regionSalesData}
              title="지역별 매출 분포"
            />
          </StyledChartContainer>

          {/* 제품 카테고리 - 도넛 차트 */}
          <StyledChartContainer>
            <DonutChart
              height={300}
              dataList={mockChartData.productCategoryData}
              title="제품 카테고리별 판매량"
            />
          </StyledChartContainer>

          {/* 웹사이트 트래픽 - 영역 차트 */}
          <StyledChartContainer>
            <AreaChart
              height={300}
              data={mockChartData.websiteTrafficData}
              title="시간별 웹사이트 방문자 수"
            />
          </StyledChartContainer>

          {/* 고객 만족도 - 게이지 차트 */}
          <StyledChartContainer>
            <GaugeChart
              height={300}
              data={mockChartData.customerSatisfactionData}
              title="고객 만족도"
            />
          </StyledChartContainer>

          {/* 수익률 - 선 차트 */}
          <StyledChartContainer>
            <LineChart
              height={300}
              data={mockChartData.profitMarginData}
              title="월별 수익률"
            />
          </StyledChartContainer>

          {/* 추가 막대 차트 */}
          <StyledChartContainer>
            <BarChart
              height={300}
              data={{
                categories: ["Q1", "Q2", "Q3", "Q4"],
                series: [
                  {
                    name: "목표",
                    data: [100, 120, 140, 160],
                  },
                  {
                    name: "실제",
                    data: [95, 125, 135, 170],
                  },
                ],
              }}
              title="분기별 목표 대비 실적"
            />
          </StyledChartContainer>
        </StyledChartsGrid>
      </StyledDashboard>
    </StyledDashboardPage>
  );
}

const StyledDashboardPage = styled.div`
  ${columnBoxStyles};
  row-gap: 1.4rem;
  width: 100%;
  height: fit-content;
`;

const StyledDashboard = styled.div`
  padding: 24px;
  background-color: ${(props) => props.theme.colors.neutrals50};
  min-height: 100vh;
`;

const StyledHeader = styled.div`
  margin-bottom: 32px;

  h1 {
    font-size: 32px;
    font-weight: 700;
    color: ${(props) => props.theme.colors.neutrals800};
    margin: 0 0 8px 0;
  }

  p {
    font-size: 16px;
    color: ${(props) => props.theme.colors.neutrals600};
    margin: 0;
  }
`;

const StyledStatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 32px;
`;

const StyledChartsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 24px;
`;

const StyledChartContainer = styled.div`
  background: ${(props) => props.theme.colors.white};
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;
