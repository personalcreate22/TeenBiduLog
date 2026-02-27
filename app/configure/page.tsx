import type { Metadata } from "next";
import ConfigureClient from "./ConfigureClient";

export const metadata: Metadata = {
    title: "Configure",
    description: "Build and personalise your Porsche 911 GT3 RS — choose your colour, interior, and options.",
};

export default function ConfigurePage() {
    return <ConfigureClient />;
}
