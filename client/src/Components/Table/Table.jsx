import React from "react";
import { Box } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Loader } from "../../utils";
import Snackbar from "@mui/material/Snackbar";

const Table = ({ columns, rows, isFetching, error, rowsPerPage, sortModel }) => {
  //////////////////////////////////////// STATES //////////////////////////////////////
  const [state, setState] = React.useState({
    open: false,
    vertical: "top",
    horizontal: "center",
  });
  const { vertical, horizontal} = state;

  //////////////////////////////////////// FUNCTIONS ///////////////////////////////////
  const handleClose = () => {
    setState({ ...state, open: false });
  };

  return (
    <div className="w-full">
      {isFetching && (
        <div className="w-full h-[11rem] flex justify-center items-center ">
          <Loader />
        </div>
      )}
      {error && (
        <Box sx={{ width: 500 }}>
          <Snackbar
            anchorOrigin={{ vertical, horizontal }}
            open={Boolean(error)}
            onClose={handleClose}
            message={error}
            key={vertical + horizontal}
          />
        </Box>
      )}
      {!isFetching && (
        <div className="flex flex-col gap-[8px]">
          <Box
            sx={{
              justifyContent: "center",
              boxShadow: "none",
              border: "1px solid #f6f9fa",
              "& .super-app-theme--header": {
                color: "#20aee3",
                fontFamily: "Montserrat, sans-serif",
              },
            }}>
            <DataGrid
              className="bg-white rounded-[6px] p-[15px]"
              rows={rows}
              columns={columns}
              initialState={{
                pagination: {
                  paginationModel: { pageSize: rowsPerPage },
                },
                sorting: {
                  sortModel: sortModel || [],
                },
              }}
              getRowId={(row) => row._id}
              pageSizeOptions={[5, 10]}
              disableRowSelectionOnClick
              disableColumnMenu
              disableSelectionOnClick
            />
          </Box>
        </div>
      )}
    </div>
  );
};

export default Table;
