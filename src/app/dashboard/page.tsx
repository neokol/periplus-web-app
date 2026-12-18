import { Button } from "@/components/ui/button";
import Link from "next/link";


const stats = [
    { value: "14", label: "χώρες" },
    { value: "31", label: "πόλεις" },
    { value: "4", label: "ταξίδια το 2026" },
    { value: "€2.870", label: "έξοδα το 2026" },
];

export default function  Dashboard() {
    return (
        <div className="mx-auto flex max-w-6xl flex-col gap-8">
            {/* 1. Header*/}
            <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
        <p className="text-sm text-muted-foreground">Καλησπέρα, Νεοκλή</p>
        <h1 className="text-3xl font-extrabold tracking-tight">Τα ταξίδια μου</h1>
        </div>
        <Button>Νέο ταξίδι</Button>
        </header>

         {/* 2. Statistics */}
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
        <div key={s.label} className="rounded-2xl border border-border bg-card p-4">
            <p className="text-2xl font-extrabold">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
        </div>
        ))}
    </div>
        </div>
    )};