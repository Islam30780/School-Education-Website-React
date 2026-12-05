import { useState } from "react";
import { Alert, Box, Button, Link, MenuItem, Paper, Stack, TextField, Typography } from "@mui/material";
import EmailOutlined from "@mui/icons-material/EmailOutlined";
import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlined from "@mui/icons-material/PhoneOutlined";
import ScheduleOutlined from "@mui/icons-material/ScheduleOutlined";
import { PageIntro, SchoolPage, SchoolSection } from "../components/education/SchoolSections";
import { panel } from "../components/education/schoolStyles";
import { SocialIcons } from "../components/layout/SocialIcons";
import { contactOverview, studentInformation } from "../data/contact";

const contactMethods = [
  ["hello@littlelearners.com", EmailOutlined, "mailto:hello@littlelearners.com"],
  ["+91 91813 23 2309", PhoneOutlined, "tel:+9191813232309"],
  ["Somewhere in the World", LocationOnOutlined],
  ["Office Hours - 9am - 6 pm", ScheduleOutlined],
];

const programs = ["Nursery", "Pre - Kindergartens", "Kindergarten"];
const fields = [
  { id: "parent-name", name: "parentName", label: "Parent Name", placeholder: "Enter Parent Name", autoComplete: "name", required: true },
  { id: "email", name: "email", label: "Email Address", placeholder: "Enter Email Address", type: "email", autoComplete: "email", required: true },
  { id: "phone", name: "phone", label: "Phone Number", placeholder: "Enter Phone Number", type: "tel", autoComplete: "tel", required: true },
  { id: "student-name", name: "studentName", label: "Student Name", placeholder: "Enter Student Name" },
  { id: "student-age", name: "studentAge", label: "Student Age", placeholder: "Enter Student Age", type: "number" },
];

function ContactMethods() {
  return (
    <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", xl: "repeat(2, minmax(0, 1fr))" } }}>
      {contactMethods.map(([label, Icon, href]) => (
        <Stack key={label} direction="row" spacing={1.5} sx={{ alignItems: "center",
          border: 2, borderColor: "divider", borderRadius: "10px", p: 2, minWidth: 0,
        }}>
          <Box sx={{
            width: 40, height: 40, flexShrink: 0, display: "grid", placeItems: "center",
            bgcolor: "background.soft", border: 2, borderColor: "divider", borderRadius: 1,
          }}>
            <Icon aria-hidden="true" fontSize="small" />
          </Box>
          {href ? (
            <Link href={href} color="text.primary" underline="hover" variant="body2" sx={{ overflowWrap: "anywhere" }}>{label}</Link>
          ) : <Typography variant="body2">{label}</Typography>}
        </Stack>
      ))}
    </Box>
  );
}

function EnquiryForm() {
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [program, setProgram] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = values.get("parentName").trim();
    const email = values.get("email").trim();
    const phone = values.get("phone").trim();
    const message = values.get("message").trim();
    const nextErrors = {};

    if (!name) nextErrors.parentName = "Parent name is required";
    else if (name.length < 3) nextErrors.parentName = "Name must be at least 3 characters";
    if (!email) nextErrors.email = "Email is required";
    else if (form.elements.namedItem("email").validity.typeMismatch) nextErrors.email = "Email is not valid";
    if (!phone) nextErrors.phone = "Phone number is required";
    if (!message) nextErrors.message = "Message is required";
    else if (message.length < 10) nextErrors.message = "Message must be at least 10 characters";

    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      setSubmitted(false);
      form.elements.namedItem(firstInvalid).focus();
      return;
    }

    form.reset();
    setProgram("");
    setSubmitted(true);
  }

  function clearError(event) {
    const { name } = event.target;
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
    if (submitted) setSubmitted(false);
  }

  return (
    <Paper component="form" id="contact-form" onSubmit={handleSubmit} noValidate elevation={0} sx={{
      ...panel, p: { xs: 2.5, sm: 4, xl: 6 },
    }}>
      <Stack spacing={3}>
        <Box sx={{
          display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
          gap: { xs: 2.5, md: 3 },
        }}>
          {fields.map((field) => (
            <TextField key={field.id} {...field} fullWidth onChange={clearError}
              error={Boolean(errors[field.name])} helperText={errors[field.name]} />
          ))}
          <TextField id="program" name="program" label="Program of Interest" select fullWidth
            slotProps={{ select: { displayEmpty: true }, inputLabel: { shrink: true } }}
            value={program} onChange={(event) => { setProgram(event.target.value); setSubmitted(false); }}>
            <MenuItem value="">Select Program</MenuItem>
            {programs.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
          </TextField>
        </Box>
        <TextField id="message" name="message" label="Message" placeholder="Enter your Message"
          multiline minRows={5} required fullWidth onChange={clearError}
          error={Boolean(errors.message)} helperText={errors.message} />
        <Button type="submit" variant="contained" sx={{ py: 1.75, fontSize: 18, border: 2, borderColor: "divider" }}>
          Submit
        </Button>
        {submitted && (
          <Alert severity="success">Form validated and cleared. For enquiries, email hello@littlelearners.com.</Alert>
        )}
      </Stack>
    </Paper>
  );
}

export function Contact() {
  return (
    <SchoolPage>
      <PageIntro {...contactOverview} id="contact-information"><ContactMethods /></PageIntro>
      <SchoolSection {...studentInformation} id="student-information" sx={{
        bgcolor: "background.soft", p: { xs: 1, md: 3 }, borderRadius: 1,
      }}>
        <SocialIcons sx={{ justifyContent: "center" }} iconSx={{ width: { xs: 68, sm: 96 } }} />
        <EnquiryForm />
      </SchoolSection>
    </SchoolPage>
  );
}
