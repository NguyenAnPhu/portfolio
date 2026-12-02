"use client";

import DownloadIcon from "@mui/icons-material/Download";
import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
import GitHubIcon from "@mui/icons-material/GitHub";
import PhoneIcon from "@mui/icons-material/Phone";
import { IconButton, Tooltip } from "@mui/material";

import { contactLinks } from "@/data/contact";
import { ContactLink } from "@/types";

const iconMap: Record<string, React.ReactNode> = {
  phone: <PhoneIcon fontSize="small" />,
  email: <EmailIcon fontSize="small" />,
  github: <GitHubIcon fontSize="small" />,
  facebook: <FacebookIcon fontSize="small" />,
  resume: <DownloadIcon fontSize="small" />,
};

export function FloatingContactBar() {
  return (
    <div className="fixed top-1/2 right-3 z-50 flex -translate-y-1/2 flex-col gap-0.5 rounded-lg border border-border bg-card/90 p-1 backdrop-blur-md sm:right-5">
      {contactLinks.map((link: ContactLink) => (
        <Tooltip key={link.type} title={link.label} placement="left">
          <IconButton
            component="a"
            href={link.href}
            download={link.type === "resume" ? "NguyenAnPhu_FullstackDeveloper.pdf" : undefined}
            target={
              link.type === "github" || link.type === "facebook" || link.type === "resume"
                ? "_blank"
                : undefined
            }
            rel="noopener noreferrer"
            aria-label={link.label}
            size="small"
            sx={{
              color: "var(--muted-foreground)",
              borderRadius: "0.375rem",
              transition: "color 0.2s ease, background-color 0.2s ease, transform 0.2s ease",
              "&:hover": {
                color: "var(--brand-500)",
                backgroundColor: "var(--muted)",
                transform: "translateX(-2px)",
              },
            }}
          >
            {iconMap[link.type]}
          </IconButton>
        </Tooltip>
      ))}
    </div>
  );
}
