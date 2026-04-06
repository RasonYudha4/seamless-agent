// components/data-table-row-actions.tsx
"use client"
import { useState } from "react"
import { MoreHorizontal } from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

interface DataTableRowActionsProps<TData> {
    row: TData
}

export function DataTableRowActions<TData>({ row }: DataTableRowActionsProps<TData>) {
    const [isViewModalOpen, setIsViewModalOpen] = useState(false)

    const handleDelete = () => {
        console.log("Deleting record:", row)
    }

    return (
        <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
            <DropdownMenu>
                <DropdownMenuTrigger className="flex h-8 w-8 items-center justify-center rounded-md p-0 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-100 focus:outline-none focus:ring-1 focus:ring-zinc-700">
                    <span className="sr-only">Open menu</span>
                    <MoreHorizontal className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-zinc-900 border-zinc-800 text-zinc-300">

                    <DialogTrigger className={"w-fit"}>
                        <DropdownMenuItem className="cursor-pointer hover:bg-zinc-800 hover:text-white">
                            View
                        </DropdownMenuItem>
                    </DialogTrigger>

                    <DropdownMenuItem
                        className="cursor-pointer text-red-500 focus:text-red-400 focus:bg-red-500/10"
                        onClick={handleDelete}
                    >
                        Delete
                    </DropdownMenuItem>

                </DropdownMenuContent>
            </DropdownMenu>

            <DialogContent className="bg-zinc-950 border-zinc-800 text-zinc-200 sm:max-w-106.25">
                <DialogHeader>
                    <DialogTitle>Record Details</DialogTitle>
                    <DialogDescription className="text-zinc-500">
                        View the raw data for this specific row.
                    </DialogDescription>
                </DialogHeader>
                <div className="mt-4 p-4 rounded-md bg-zinc-900 border border-zinc-800 overflow-auto max-h-75">
                    <pre className="text-xs text-emerald-400">
                        {JSON.stringify(row, null, 2)}
                    </pre>
                </div>
            </DialogContent>
        </Dialog>
    )
}