import Link from "next/link";
import { MainMenuRootList } from "@/components/layout/MobileMenuCloneContext";

function LinkSwap({ label }: { label: string }) {
    return (
        <span className="at-link-swap">
            <span className="text-1">{label}</span>
            <span className="text-2">{label}</span>
        </span>
    );
}

export default function MainMenuServer() {
    return (
        <MainMenuRootList>
            <li><Link href="/#arena"><LinkSwap label="Arena" /></Link></li>
            <li><Link href="/#engine"><LinkSwap label="Engine" /></Link></li>
            <li><Link href="/#agents"><LinkSwap label="Agents" /></Link></li>
            <li><Link href="/architecture"><LinkSwap label="Architecture" /></Link></li>
            <li><Link href="/lean"><LinkSwap label="Lean proofs" /></Link></li>
            <li><Link href="/rattle"><LinkSwap label="Rattle proofs" /></Link></li>
            <li><Link href="/#research"><LinkSwap label="Research" /></Link></li>
        </MainMenuRootList>
    );
}
