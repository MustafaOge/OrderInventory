import type { ReactNode } from "react"
import { ArrowLeft } from "lucide-react"
import { Link } from "react-router"
import { Skeleton } from "@/components/ui/skeleton"

export function DetailLayout({ children, actions }: { children: ReactNode, actions?: ReactNode }) {
    return (
        <section className="mx-auto max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <Link to="/" className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
                    <ArrowLeft aria-hidden className="size-4" /> Ürünlere dön
                </Link>
                {actions}
            </div>
            {children}
        </section>
    )
}

export function DetailLoading() {
    return (
        <DetailLayout>
            <div role="status" className="space-y-5 rounded-2xl border bg-card p-6">
                <span className="sr-only">Yükleniyor...</span>
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-4 w-1/3" />
                <Skeleton className="h-24 w-full" />
            </div>
        </DetailLayout>
    )
}

export function DetailMessage({ children }: { children: ReactNode }) {
    return (
        <DetailLayout>
            <p role="alert" className="rounded-xl border bg-card p-6 text-center font-medium text-destructive [overflow-wrap:anywhere]">
                {children}
            </p>
        </DetailLayout>
    )
}
