import { DataTable } from "@/components/DataTable"
import { DataTableRowActions } from "@/components/DataTableAction"
import type { ColumnDef } from "@tanstack/react-table"

type Department = {
    departmentId: string
    department_name: string
}

const departmentColumns: ColumnDef<Department>[] = [
    {
        accessorKey: "departmentId",
        header: "Department ID",
    },
    {
        accessorKey: "department_name",
        header: "Department Name",
    },
    {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => {
            return <DataTableRowActions row={row.original} />
        },
    },
]

const departmentData: Department[] = [
    { departmentId: "DEP-01", department_name: "Engineering" },
    { departmentId: "DEP-02", department_name: "Human Resources" },
    { departmentId: "DEP-03", department_name: "Marketing" },
    { departmentId: "DEP-04", department_name: "Sales" },
]

export default function DepartmentPage() {
    return (
        <div className="h-full p-6 flex flex-col gap-4 text-zinc-100">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Departments</h2>
                <p className="text-sm text-zinc-400">
                    Manage and view all company departments here.
                </p>
            </div>

            <div className="w-full bg-zinc-900/50 rounded-md">
                <DataTable columns={departmentColumns} data={departmentData} />
            </div>
        </div>
    )
}