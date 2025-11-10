export interface contactInformation {
  email: string,
  phone: string,
  applicationFormLink: string | undefined
  socials: {
    instagram: string | undefined,
    facebook: string | undefined,
    linkedin: string | undefined,
    youtube: string | undefined
  },
}

export const contactInformation: contactInformation = {
  email: "samyuha@uandi.org.in",
  phone: "+91 97390 84991",
  applicationFormLink: "https://airtable.com/appomVmjkz4LnHJck/pagovSiPpEuqNfO6h/form",
  socials: {
    instagram: "https://www.instagram.com/uandi.org.in/",
    facebook: "https://www.facebook.com/uandi.org.in/",
    linkedin: "linkedin.com/company/u&i-charity/",
    youtube: "https://www.youtube.com/@ui7153",
  },
}