import type { Metadata } from "next";
import ModelsClient from "./ModelsClient";

export const metadata: Metadata = {
    title: "Models",
    description: "Explore the full Porsche model lineup — from the iconic 911 to the electric Taycan.",
};

export default function ModelsPage() {
    return <ModelsClient />;
}
