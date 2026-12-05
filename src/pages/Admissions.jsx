import {
  Box, Card, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography,
} from "@mui/material";
import { PageIntro, SchoolPage, SchoolSection } from "../components/education/SchoolSections";
import { cardGrid, panel } from "../components/education/schoolStyles";
import { admissionsOverview, process, steps, fees, feeRows, serviceRows } from "../data/admissions";

function FeeTable({ label, rows, hasHeader = false }) {
  const bodyRows = hasHeader ? rows.slice(1) : rows;
  return (
    <TableContainer component={Paper} elevation={0} role="region" aria-label={label} tabIndex={0} sx={{ ...panel }}>
      <Table aria-label={label} sx={{ minWidth: hasHeader ? 620 : 0 }}>
        {hasHeader && (
          <TableHead sx={{ bgcolor: "secondary.main" }}>
            <TableRow>
              {rows[0].map((heading) => (
                <TableCell key={heading} scope="col" sx={{ fontWeight: 700 }}>{heading}</TableCell>
              ))}
            </TableRow>
          </TableHead>
        )}
        <TableBody>
          {bodyRows.map(([heading, ...amounts]) => (
            <TableRow key={heading}>
              <TableCell component="th" scope="row" sx={{ fontWeight: 600 }}>{heading}</TableCell>
              {amounts.map((amount) => <TableCell key={amount}>{amount}</TableCell>)}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export function Admissions() {
  return (
    <SchoolPage>
      <PageIntro {...admissionsOverview} />
      <SchoolSection {...process} id="admission-process">
        <Box component="ol" sx={{ ...cardGrid, listStyle: "none", p: 0, m: 0 }}>
          {steps.map(({ title, description }, index) => (
            <Stack component="li" key={title} spacing={2} data-aos="fade-up">
              <Typography aria-hidden="true" sx={{
                ...panel, alignSelf: "start", bgcolor: "background.paper",
                px: 2.5, py: 0.5, fontSize: 32, fontWeight: 700,
              }}>
                {String(index + 1).padStart(2, "0")}
              </Typography>
              <Card sx={{ ...panel, flex: 1, p: 3 }}>
                <Typography variant="h3" sx={{ fontSize: 24, mb: 1.5 }}>{title}</Typography>
                <Typography color="text.secondary">{description}</Typography>
              </Card>
            </Stack>
          ))}
        </Box>
      </SchoolSection>
      <SchoolSection {...fees} id="fee-structure">
        <FeeTable label="Program fees" rows={feeRows} hasHeader />
        <Stack spacing={2}>
          <Typography variant="h3" sx={{ fontSize: 26 }}>Additional Services</Typography>
          <FeeTable label="Additional services" rows={serviceRows} />
        </Stack>
      </SchoolSection>
    </SchoolPage>
  );
}
