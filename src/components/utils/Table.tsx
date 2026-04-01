import { useState } from "react";

interface TableProps<T> {
    columns: Array<keyof T>;
    data: T[];
    emptyMessage?: string;
    rowsPerPage?: number;
    onRowClick?: (row: T) => void;
}

const Table = <T extends object>({
    columns,
    data,
    emptyMessage = "No data available",
    rowsPerPage = 10,
    onRowClick,
}: TableProps<T>) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState("");

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(event.target.value);
        setCurrentPage(1);
    };

    const filteredData = data.filter((row) =>
        columns.some((column) =>
            String(row[column]).toLowerCase().includes(searchQuery.toLowerCase())
        )
    );

    const totalPages = Math.ceil(filteredData.length / rowsPerPage);
    const currentData = filteredData.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );

    const handlePageChange = (page: number) => {
        if (page > 0 && page <= totalPages) {
            setCurrentPage(page);
        }
    };

    return (
        <div className="w-full">
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="px-4 py-2 border border-[#263342] rounded-lg w-full bg-[#0F1720] text-[#F7F3EA] placeholder:text-[#526173] focus:ring-2 focus:ring-[#CFA85A] focus:outline-none"
                />
            </div>

            <div className="overflow-x-auto rounded-lg border border-[#263342] bg-[#111A23] shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
                <table className="min-w-full border-collapse">
                    <thead className="bg-[#0F1720] sticky top-0 z-10">
                        <tr>
                            {columns.map((column) => (
                                <th
                                    key={String(column)}
                                    className="px-4 py-3 text-left text-xs font-semibold text-[#9DB0C3] uppercase tracking-wider"
                                >
                                    {String(column)}
                                </th>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {currentData.length > 0 ? (
                            currentData.map((row, rowIndex) => (
                                <tr
                                    key={rowIndex}
                                    className={`transition duration-200 ${rowIndex % 2 === 0 ? "bg-[#111A23]" : "bg-[#0F1720]"
                                        } hover:bg-[#152333] cursor-pointer`}
                                    onClick={() => onRowClick?.(row)}
                                >
                                    {columns.map((column) => (
                                        <td
                                            key={String(column)}
                                            className="px-4 py-3 text-sm text-[#CAD3DF]"
                                        >
                                            {String(row[column])}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={columns.length}
                                    className="text-center py-6 text-[#7F8B99]"
                                >
                                    {emptyMessage}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div className="flex flex-wrap justify-between items-center mt-4 text-sm">
                <span className="text-[#9DB0C3]">
                    Showing {currentPage} of {totalPages}
                </span>
                <div className="flex gap-2 mt-2 max-[450px]:w-full max-[450px]:justify-between">
                    <button
                        className="px-3 py-1.5 bg-[#111A23] border border-[#263342] rounded text-[#CAD3DF] hover:bg-[#152333] transition disabled:opacity-50"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </button>
                    <button
                        className="px-3 py-1.5 bg-[#111A23] border border-[#263342] rounded text-[#CAD3DF] hover:bg-[#152333] transition disabled:opacity-50"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Table;
