import { BarChart } from "@mantine/charts";
import { Box, Card, Grid, Stack, Text, Title } from "@mantine/core";
import type { CompanySummary } from "../services/summaries.domain";

export function CompanySummaryCard({ company }: { company: CompanySummary }) {
  const { ticker, forms, last10KReportDate } = company;
  const totalFilings = forms.reduce((total, { amount }) => total + amount, 0);
  const formsByCount = [...forms].sort((a, b) => b.amount - a.amount);

  return (
    <Card component="article" withBorder p="lg">
      <Title order={3}>{ticker}</Title>
      <Text size="sm" c="dimmed" mb="md">
        Filing activity in the last 12 months
      </Text>
      <Grid align="center">
        <Grid.Col span={{ base: 12, sm: 4 }}>
          <Stack component="dl" m={0}>
            <Box>
              <Text component="dt" size="sm" c="dimmed">
                Total filings
              </Text>
              <Text component="dd" m={0} fw={600}>
                {totalFilings}
              </Text>
            </Box>
            <Box>
              <Text component="dt" size="sm" c="dimmed">
                Unique forms
              </Text>
              <Text component="dd" m={0} fw={600}>
                {forms.length}
              </Text>
            </Box>
            <Box>
              <Text component="dt" size="sm" c="dimmed">
                Latest 10-K report date
              </Text>
              <Text component="dd" m={0} fw={600}>
                {last10KReportDate?.slice(0, 10) ?? "Unavailable"}
              </Text>
            </Box>
          </Stack>
        </Grid.Col>
        <Grid.Col span={{ base: 12, sm: 8 }}>
          {forms.length > 0 ? (
            <BarChart
              h={220}
              orientation="vertical"
              aria-label={`${ticker} filings by form in the last 12 months`}
              data={formsByCount}
              dataKey="form"
              series={[{ name: "amount", label: "Filings", color: "teal.6" }]}
              xAxisProps={{ allowDecimals: false }}
              maxBarWidth={48}
            />
          ) : (
            <Text c="dimmed">No filings in the last 12 months.</Text>
          )}
        </Grid.Col>
      </Grid>
    </Card>
  );
}
