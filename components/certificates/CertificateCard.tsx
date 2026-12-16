"use client";

import CloseIcon from "@mui/icons-material/Close";
import { Dialog, IconButton } from "@mui/material";
import { useState } from "react";

import { LazyImage } from "@/components/common/LazyImage";
import { Certificate } from "@/types";

interface CertificateCardProps {
  certificate: Certificate;
}

export function CertificateCard({ certificate }: CertificateCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/60 hover:shadow-[0_12px_32px_-16px_var(--shadow-strong)]"
        onClick={() => setOpen(true)}
      >
        <div className="relative aspect-4/3 w-full overflow-hidden border-b border-border bg-muted/30">
          <LazyImage
            src={certificate.image}
            alt={certificate.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
        <div className="p-5">
          <h3 className="text-sm leading-6 font-semibold text-foreground transition-colors duration-200 group-hover:text-brand-500 line-clamp-2">
            {certificate.title}
          </h3>
        </div>
      </div>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="lg"
        fullWidth
        sx={{
          "& .MuiDialog-paper": {
            backgroundColor: "transparent",
            backgroundImage: "none",
            boxShadow: "none",
            overflow: "hidden",
            margin: 2,
          },
        }}
      >
        <div className="relative flex flex-col items-center justify-center">
          <IconButton
            onClick={() => setOpen(false)}
            sx={{
              position: "absolute",
              top: -40,
              right: 0,
              color: "white",
              zIndex: 10,
              backgroundColor: "rgba(0,0,0,0.5)",
              "&:hover": { backgroundColor: "rgba(0,0,0,0.8)" },
            }}
          >
            <CloseIcon />
          </IconButton>
          <div className="relative h-[80vh] w-[90vw] max-w-5xl rounded-lg border border-border bg-card p-2 sm:p-4">
            <LazyImage
              src={certificate.image}
              alt={certificate.title}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
        </div>
      </Dialog>
    </>
  );
}
