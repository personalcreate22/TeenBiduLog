import type { Metadata } from "next";
import HeritageClient from "./HeritageClient";

export const metadata: Metadata = {
    title: "Heritage",
    description: "Seven decades of Porsche — from the original 356 to the 911 GT3 RS. A story of obsession.",
};

export default function HeritagePage() {
    return <HeritageClient />;
}
