import { Box, Typography } from "@mui/material";
import React from "react";
import { CiSearch } from "react-icons/ci";
import { styled } from "@mui/material/styles";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import axios from "axios";
import { useState } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "purple",
    color: theme.palette.common.white,
    fontSize: 20,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 20,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
 
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

const AllResumes = () => {
  const [resumeData, setResumeData] = useState([]);
 
  const [dummyData,setDummyData]=useState([]);

  useEffect(() => {
    getResumeData();
  }, []);

  const getResumeData = async () => {
    try {
      let apiResponse = await axios.get(" https://resumebuilderbe-3e1y.onrender.com");
      if (apiResponse.status == 200) {
        setResumeData(apiResponse.data);
        setDummyData(apiResponse.data)
      } else {
        toast.error("Api fetching failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Api fetching failed");
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await axios.delete(
        `  https://resumebuilderbe-3e1y.onrender.com/${id}`,
      );
      if (apiResponse.status == 200) {
        toast.success("Deleted successfully");
        getResumeData();
      } else {
        toast.error("Api calling failed");
      }
    } catch (error) {
      console.log(error);
      toast.error("Deletion failed");
    }
  };

  const onSearch = (value) => {
    let filteredData = dummyData.filter((eachData) =>
      eachData.jobRole.toLowerCase().includes(value.toLowerCase()),
    );
    setResumeData(filteredData);
  };

  return (
    <>
      <Typography
        sx={{ fontWeight: "bold", textAlign: "center", my: 5 }}
        variant="h4"
      >
        All Saved Resumes
      </Typography>

      <Box sx={{ mx: 15, my: 5 }}>
        <Typography variant="p">
          All resumes submitted to the platforms in one place, allowing
          administrators or recruiters view, search, filter, and manage
          candidate profiles.It provides a quick overview of available
          candidates and their key details, making the recruitment and
          candidate-selection process more organized and efficient
        </Typography>
      </Box>

      <Box
        sx={{
          textAlign: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <input
           onChange={(e)=>onSearch(e.target.value)}
          style={{
            width: 500,
            height: 30,
            position: "relative",
            paddingLeft: 10,
          }}
          placeholder="Search Candidate by their Job Roles"
          type="text"
        />

        <CiSearch style={{ position: "absolute", right: 520 }} />
      </Box>

      <TableContainer component={Paper}>
        <Table
          sx={{ maxWidth: 1250, mx: 15, my: 5 }}
          aria-label="customized table"
        >
          <TableHead>
            <TableRow>
              <StyledTableCell>#</StyledTableCell>
              <StyledTableCell>Resume</StyledTableCell>
              <StyledTableCell>Job Role</StyledTableCell>
              <StyledTableCell>...</StyledTableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {resumeData.map((eachData, index) => (
              <StyledTableRow>
                <StyledTableCell component="th" scope="row">
                  {index + 1}
                </StyledTableCell>
                <StyledTableCell>{eachData.fullName}</StyledTableCell>
                <StyledTableCell>{eachData.jobRole}</StyledTableCell>
                <StyledTableCell>
                  <button onClick={() => onDeleteClick(eachData.id)}>
                    DELETE
                  </button>
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
};

export default AllResumes;