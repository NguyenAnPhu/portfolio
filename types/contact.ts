export type ContactType = "phone" | "email" | "github" | "facebook" | "resume";

export type ContactLink = {
  type: ContactType;
  label: string;
  value: string;
  href: string;
};
