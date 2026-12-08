import { Metadata } from "next";
import TestimonialsPage from "@/app/components/Testimonials/TestimonialsPage";

export const metadata: Metadata = {
  title: "Customer Testimonials - What Our Clients Say | Asti Infotech",
  description: "Read real reviews and testimonials from our satisfied customers. See how Asti Infotech's products like AFM, DialTM, TRAKOM, IMPRINT, and Video KYC have transformed businesses.",
  keywords: [
    "Asti Infotech reviews",
    "customer testimonials",
    "AFM reviews",
    "DialTM reviews",
    "TRAKOM reviews",
    "IMPRINT reviews",
    "client feedback",
    "G2 reviews",
    "fleet management reviews",
    "video conferencing reviews",
  ],
};

export default function Testimonials() {
  return <TestimonialsPage />;
}
