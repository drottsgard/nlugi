import { Anchor, Table } from "@mantine/core";
import type { Filing } from "../services/filings.domain";

export function FilingsTable({
  ticker,
  filings,
}: {
  ticker: string;
  filings: Filing[];
}) {
  return (
    <Table.ScrollContainer minWidth={560}>
      <Table aria-label={`${ticker} filings`} striped>
        <Table.Thead>
          <Table.Tr>
            <Table.Th scope="col">Form</Table.Th>
            <Table.Th scope="col">Filing date</Table.Th>
            <Table.Th scope="col">Report date</Table.Th>
            <Table.Th scope="col">Accession number</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {filings.map((filing) => (
            <Table.Tr key={filing.accessionNumber}>
              <Table.Td>{filing.form}</Table.Td>
              <Table.Td>{filing.filingDate}</Table.Td>
              <Table.Td>{filing.reportDate || "—"}</Table.Td>
              <Table.Td>
                <Anchor
                  href={filing.filingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {filing.accessionNumber}
                </Anchor>
              </Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
}
