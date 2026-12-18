import Link from "next/dist/client/link";
import Image from "next/image";


export default function Sidebar() {
    return (
        <nav className="sticky top-0 flex h-screen w-64 shrink-0 flex-col gap-6 border-r border-border bg-card p-4" >
            <div className="flex items-center justify-between p-4">
                <Link href="/" className="flex items-center gap-2"><Image src="/vercel.svg" alt="Periplus" width={40} height={40} />
                    <span className="text-lg font-extrabold">Periplus</span>
                </Link>
            </div>
            <div className="flex flex-col gap-1">
                <Link href="/trips" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent hover:font-bold">Ταξίδια</Link>
                <Link href="/statistics" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent hover:font-bold">Στατιστικά</Link>  
            </div>
            <div className="flex flex-col gap-1">
                <h2 className="px-3 pb-1 text-xs font-semibold tracking-wider text-muted-foreground">
                Τα ταξίδια σου
                </h2>                <Link href="/trips/trip1" className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent hover:font-bold">Λισαβόνα</Link>
            </div>
            <div>
                
            </div>
        </nav>
    );
}