import React, { useEffect, useState } from "react";
import Topbar from "./Topbar";
import { Table } from "../../Components";
import { useDispatch, useSelector } from "react-redux";
import { getClients, getEmployeeClients } from "../../redux/action/user";
import { getUserReducer, getClientsReducer } from "../../redux/reducer/user";
import { Tooltip } from "@mui/material";
import { PiTrashLight } from "react-icons/pi";
import { CiEdit } from "react-icons/ci";
import User from "./User";
import DeleteClient from "./Delete";
import EditClient from "./Edit";


const Clients = () => {
  ////////////////////////////////////// VARIABLES /////////////////////////////////////
  const dispatch = useDispatch();
  const { clients, allClients, isFetching, error, loggedUser } = useSelector((state) => state.user);
  const columns = [
    {
      field: "uid",
      headerName: "ID",
      width: 80,
      headerClassName: "super-app-theme--header",
      renderCell: (params) => (
        <Tooltip title={""}>
          <span className="font-primary capitalize">{params.row.uid}</span>
        </Tooltip>
      ),
    },
    {
      headerClassName: "super-app-theme--header",
      field: "firstName",
      headerName: "Client Name",
      flex: 1,
      minWidth: 200,
      valueGetter: (params) => `${params.row.firstName} ${params.row.lastName}`,
      renderCell: (params) => (
        <div className="capitalize text-[#20aee3] font-primary hover:text-[#007bff] cursor-pointer font-light">
          {params.row.firstName} {params.row.lastName}
        </div>
      ),
    },
    {
      field: "username",
      headerName: "Username",
      headerClassName: "super-app-theme--header",
      flex: 0.8,
      minWidth: 150,
      renderCell: (params) => <div className="capitalize font-primary">{params.row.username}</div>,
    },
    {
      field: "email",
      headerName: "Email",
      headerClassName: "super-app-theme--header",
      flex: 1.2,
      minWidth: 220,
      renderCell: (params) => <div className="text-[#20aee3] font-primary font-light">{params.row?.email}</div>,
    },
    {
      field: "phone",
      headerName: "Phone",
      headerClassName: "super-app-theme--header",
      flex: 0.7,
      minWidth: 140,
      renderCell: (params) => <div className="font-primary">{params.row.phone}</div>,
    },
    {
      field: "action",
      headerName: "Action",
      width: 100,
      sortable: false,
      headerClassName: "super-app-theme--header",
      renderCell: (params) => (
        <div className="flex gap-[10px]">
          {
            loggedUser?.role != 'employee' &&
            <Tooltip placement="top" title="Delete" arrow>
              <span>
                <PiTrashLight
                  onClick={() => handleOpenDeleteModal(params.row._id)}
                  className="cursor-pointer text-red-500 text-[23px] hover:text-red-400"
                />
              </span>
            </Tooltip>
          }
          <Tooltip placement="top" title="Edit" arrow>
            <span>
              <CiEdit
                onClick={() => handleOpenEditModal(params.row)}
                className="cursor-pointer text-green-500 text-[23px] hover:text-green-600"
              />
            </span>
          </Tooltip>
        </div>
      ),
    },
  ];

  ////////////////////////////////////// STATES ////////////////////////////////////////
  const [openEditModal, setOpenEditModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [openFilters, setOpenFilters] = useState(false);
  const [isFiltered, setIsFiltered] = useState(false);
  const [openUser, setOpenUser] = useState(false);

  ////////////////////////////////////// USE EFFECTS ////////////////////////////////////
  useEffect(() => {
    if (clients.length === 0) {
      loggedUser.role == 'employee'
        ?
        dispatch(getEmployeeClients())
        :
        dispatch(getClients());
    }
  }, []);
  useEffect(() => {
    if (!isFiltered) {
      dispatch(getClientsReducer(allClients));
    }
  }, [isFiltered]);

  ////////////////////////////////////// FUNCTIONS //////////////////////////////////////////
  const handleOpenEditModal = (client) => {
    dispatch(getUserReducer(client));
    setOpenEditModal(true);
  };

  const handleOpenDeleteModal = (userId) => {
    setSelectedUserId(userId);
    setOpenDeleteModal(true);
  };

  // Sort clients by createdAt (most recent first)
  const sortedClients = [...clients].sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  return (
    <div className="w-full">

      <EditClient open={openEditModal} setOpen={setOpenEditModal} />
      <DeleteClient open={openDeleteModal} setOpen={setOpenDeleteModal} userId={selectedUserId} />
      <User open={openUser} setOpen={setOpenUser} />

      <Topbar
        openFilters={openFilters}
        setOpenFilters={setOpenFilters}
        isFiltered={isFiltered}
        setIsFiltered={setIsFiltered}
      />
      <Table
        rows={sortedClients}
        columns={columns}
        isFetching={isFetching}
        error={error}
        rowsPerPage={10}
      />
    </div>
  );
};

export default Clients;
