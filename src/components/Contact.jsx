import { Box, Button, Typography } from "@mui/material";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import VideoAvatar from "./VideoAvatar";
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const Contact = ({ mode }) => {
  return (
    <Box sx={{ padding: 2 }} id="contacto">
      <Typography variant="h5" align="justify" sx={{ mb: 2 }}>
        Contacto
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
          }}
        >
          <Button
            variant="text"
            size="small"
            target="_blank"
            href="https://mail.google.com/mail/?view=cm&fs=1&to=sofiialcaraz16@gmail.com"
            startIcon={<EmailIcon />}
          >
            sofiialcaraz16@gmail.com
          </Button>
            <Button
            variant="text"
            size="small"
            target="_blank"
            href="https://www.linkedin.com/in/sofia-alcaraz/"
            startIcon={<LinkedInIcon />}
          >
            Linkedin
          </Button>
          <Button
            variant="text"
            size="small"
            target="_blank"
            href="https://www.google.com/maps?q=-34.6037,-58.3816"
            startIcon={<LocationOnIcon />}
          >
            Buenos Aires, Argentina
          </Button>
        </Box>
        <VideoAvatar mode={mode} />
      </Box>
    </Box>
  );
};
export default Contact;
