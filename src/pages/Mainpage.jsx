import { Grid } from "@mui/material";
import React, { useState } from "react";
import Preview from "../components/Preview";
import Form from "../components/Form";



const Mainpage = () => {

  const [resumeData,setResumeData]=useState(
    {fullName:'',
      location:'',
      jobRole:'',
      email:'',
      contactNumber:'',
      linkedInLink:'',
      gitHubLink:'',
      degree:'',
      university:'',
      year:'',
      skill:[],
      summary:''
    })
  return (
    <Grid sx={{p:7}} container spacing={2}>
      <Grid size={6}>
       <Form setResumeData={setResumeData} resumeData={resumeData}/>
      </Grid>
      <Grid size={6}>
        <Preview resumeData={resumeData}  />
      </Grid>
    </Grid>
  );
};

export default Mainpage;
