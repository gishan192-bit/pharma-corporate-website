import ortho from "@/assets/therapy-orthopaedics.png.asset.json";
import gyn from "@/assets/therapy-gynaecology.png.asset.json";
import neuro from "@/assets/therapy-neuro.png.asset.json";
import paed from "@/assets/therapy-paediatrics.png.asset.json";
import resp from "@/assets/therapy-respiratory.png.asset.json";
import cardio from "@/assets/therapy-cardio.png.asset.json";
import swiss from "@/assets/partner-swiss-garniers.png.asset.json";
import raven from "@/assets/partner-ravenbhel.png.asset.json";
import ultra from "@/assets/partner-ultra-drugs.png.asset.json";
import daff from "@/assets/partner-daffohils.png.asset.json";
import who from "@/assets/accr-who.png.asset.json";
import eu from "@/assets/accr-eu.png.asset.json";
import canada from "@/assets/accr-canada.png.asset.json";
import ivory from "@/assets/accr-ivory-coast.png.asset.json";
import baijnath from "@/assets/leader-baijnath-gupta.jpg.asset.json";
import devanssh from "@/assets/leader-devanssh-bhanushali.jpg.asset.json";
import sandeeip from "@/assets/leader-sandeeip-cchoudhary.jpg.asset.json";

export const company = {
  name: "Kaaya Labs LLP",
  tagline: "Your Health, Our Mission",
  gstin: "27ABCFK5667N1ZO",
  addressLines: [
    "A-222, Runwal Commercial Complex",
    "L.B.S. Road, Mulund (West)",
    "Mumbai – 400 080, Maharashtra, India",
  ],
  phone: "+91 87792 15151",
  phoneHref: "tel:+918779215151",
  email: "kaayalabs@gmail.com",
};

export const therapies = {
  current: [
    { name: "Orthopaedics", icon:"/images/therapy-orthopaedics.png", note: "Bone, joint and musculoskeletal care." },
    { name: "Gynaecology", icon:"/images/therapy-gynaecology.png", note: "Therapies for women's health." },
    { name: "CNS / Neuro", icon:"/images/therapy-neuro.png", note: "Central Nervous System therapeutics." },
  ],
  upcoming: [
    { name: "Paediatrics", icon:"/images/therapy-paediatrics.png", note: "Medicines for children's health." },
    { name: "Respiratory Health", icon:"/images/therapy-respiratory.png", note: "Care for the lungs and airways." },
    { name: "Cardio / Diabetic", icon:"/images/therapy-cardio.png", note: "Cardiovascular and diabetes care." },
  ],
};

export const partners = [
  { name: "Swiss Garniers Group", logo: "/images/partner-swiss-garniers.png" },
  { name: "Ravenbhel Healthcare Pvt. Ltd.", logo: "/images/partner-ravenbhel.png" },
  { name: "Ultra Drugs Pvt. Ltd.", logo: "/images/partner-ultra-drugs.png" },
  { name: "Daffohils Laboratories Pvt. Ltd.", logo: "/images/partner-daffohils.png" },
];

export const accreditations = [
  { name: "WHO – GMP", logo:"/images/accr-who.png", note: "" },
  { name: "EU – GMP", logo:"/images/accr-eu.png", note: "Accreditation under process (Swiss Garniers Group)" },
  { name: "PIC/S – Canada", logo:"/images/accr-canada.png", note: "" },
  { name: "MOH – Ivory Coast", logo:"/images/accr-ivory-coast.png", note: "" },
];

export const leaders = [
  {
    name: "Baijnath Gupta",
    role: "Chairman",
    photo: "/images/leader-baijnath-gupta.jpg",
    bio: "A visionary with strong business acumen and more than 30 years of experience in the metal industry. He is the driving force behind the company's strategic decisions.",
  },
  {
    name: "Devanssh Bhanushali",
    role: "Chief Executive Officer",
    photo: "/images/leader-devanssh-bhanushali.jpg",
    bio: "A professional with rich experience in finance and real estate development, skilled in managing complex projects, financial resources and operations.",
  },
  {
    name: "Sandeeip Cchoudhary",
    role: "Managing Director",
    photo: "/images/leader-sandeeip-cchoudharya.jpg",
    bio: "Brings over five years of experience in the pharmaceutical industry, with a strong understanding of the market and a deep passion for science.",
  },
];
