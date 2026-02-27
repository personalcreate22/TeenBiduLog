import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
    title: "Contact",
    description: "Connect with a Porsche specialist. Enquire about a model, schedule a test drive, or visit your nearest Centre.",
};

export default function ContactPage() {
    return <ContactClient />;
}
