import { AgGridReact } from "ag-grid-react";
import type { ColDef } from "ag-grid-community";
import { Form } from "react-router";
import type { User } from "@prisma-app/client";
import "~/setup/ag-grid";

export function UsersGrid({ users }: { users: User[] }) {
  const columnDefs: ColDef<User>[] = [
    { field: "id", headerName: "ID", sortable: true, filter: true, width: 100 },
    {
      field: "age",
      headerName: "Age",
      sortable: true,
      filter: true,
      width: 120,
    },
    {
      field: "password",
      headerName: "Password",
      sortable: true,
      filter: true,
      flex: 1,
    },
    {
      headerName: "Actions",
      width: 120,
      cellRenderer: (params: any) => {
        return (
          <Form
            method="delete"
            style={{ height: "100%", display: "flex", alignItems: "center" }}
          >
            <input type="hidden" name="id" value={params.data.id} />
            <button
              type="submit"
              style={{
                padding: "4px 12px",
                backgroundColor: "#dc2626",
                color: "white",
                fontSize: "14px",
                fontWeight: "500",
                border: "none",
                cursor: "pointer",
              }}
              onClick={(e) => {
                if (!confirm("Are you sure you want to delete this user?")) {
                  e.preventDefault();
                }
              }}
              onMouseOver={(e) =>
                (e.currentTarget.style.backgroundColor = "#b91c1c")
              }
              onMouseOut={(e) =>
                (e.currentTarget.style.backgroundColor = "#dc2626")
              }
            >
              Delete
            </button>
          </Form>
        );
      },
    },
  ];

  return (
    <div style={{ height: 600, width: "100%" }}>
      <AgGridReact
        rowData={users}
        columnDefs={columnDefs}
        pagination={true}
        paginationPageSize={10}
        paginationPageSizeSelector={[10, 20, 50, 100]}
        animateRows={true}
        defaultColDef={{
          resizable: true,
        }}
      />
    </div>
  );
}
