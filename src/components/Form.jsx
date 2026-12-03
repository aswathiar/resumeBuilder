import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import TextField from "@mui/material/TextField";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import jobRole from "../assets/jobRole.json";
import summaries from "../assets/summaries.json"
import jobSkills from "../assets/jobSkills.json"
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";



const Form = ({setResumeData,resumeData}) => {
  const navigate = useNavigate()
  
  const steps = [
    "Basic Information",
    "Contact Details",
    "Educational Details",
    "Review & Submit",
  ];
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  const onJobRoleSelect = (role) => {
  setResumeData({
    ...resumeData,
    summary: summaries[role],
    skill: jobSkills[role],
    jobRole: role
  })
}
const handleSubmit = async()=>{
  try {
    if (
      resumeData.fullName =='' ||
            resumeData.location =='' ||
        resumeData.jobRole =='' ||
        resumeData.email =='' ||
        resumeData.contactNumbern== 0 ||
        resumeData.linkedInLink ==''||
        resumeData.gitHubLink ==''||
        resumeData.degree ==''||
        resumeData.university ==''||
        resumeData.year == 0 ||
        resumeData.skill == [] ||
        resumeData.summary == ''
    ) {
      toast.error("please fill the form")
    }else{
      let apiResponse = await axios.post('  https://resumebuilderbe-3e1y.onrender.com',resumeData)
     
      
      if (apiResponse.status==201) {
        toast.success('successfully resume addedd')
        navigate(`/${apiResponse.data.id}/resume`)
      }else{
        toast.error('failed to add resume')
      }

    }
    
  } catch (error) {
    console.log(error);
    alert('api call failed')
    
  }
}

  const renderForm = () => {
    switch (activeStep) {
      case 0:
        return (
          <>
            <Typography variant="h4">Personal Details</Typography>
            <TextField onChange={(e)=>setResumeData({...resumeData,fullName:e.target.value})}value={resumeData.fullName}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Full Name"
              variant="standard"
            />
            <TextField onChange={(e)=>setResumeData({...resumeData,location:e.target.value})}value={resumeData.location}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Location"
              variant="standard"
            />
            <FormControl  fullWidth>
              <InputLabel id="demo-simple-select-label">JobRole</InputLabel>
              <Select 
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="jobRole"
                onChange={(e)=>onJobRoleSelect(e.target.value)}
              >
                {jobRole.jobRoles.map((eachJob, index) => (
                  <MenuItem value={eachJob} key={index}>
                    {eachJob}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </>
        );
        break;
      case 1:
        return (
          <>
            <Typography variant="h4">Contact Details</Typography>
            <TextField onChange={(e)=>setResumeData({...resumeData,email:e.target.value})}value={resumeData.email}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Email"
              variant="standard"
            />
            <TextField onChange={(e)=>setResumeData({...resumeData,contactNumber:e.target.value})}value={resumeData.contactNumber}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Contact Number"
              variant="standard"
            />
            <TextField onChange={(e)=>setResumeData({...resumeData,linkedInLink:e.target.value})}value={resumeData.linkedInLink}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Linkedin Link"
              variant="standard"
            />
            <TextField onChange={(e)=>setResumeData({...resumeData,gitHubLink:e.target.value})}value={resumeData.gitHubLink}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Github Link"
              variant="standard"
            />
          </>
        );
        break;
      case 2:
        return (
          <>
            <Typography variant="h4">Education Details</Typography>
            <TextField onChange={(e)=>setResumeData({...resumeData,degree:e.target.value})}value={resumeData.degree}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Bachrlor of Degree"
              variant="standard"
            />
            <TextField onChange={(e)=>setResumeData({...resumeData,university:e.target.value})}value={resumeData.university}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="University/ College Name"
              variant="standard"
            />
            <TextField onChange={(e)=>setResumeData({...resumeData,year:e.target.value})}value={resumeData.year}
              sx={{ width: "100%", mb: 1 }}
              id="standard-basic"
              label="Year Graduation"
              variant="standard"
            />
          </>
        );
        break;
      case 3:
        return (
          <>
            <Typography variant="h6">
              Our AI will generate Skills & Summary according to your job role.
              Click the Generate Skill & Summary button to Proceed.
            </Typography>
          </>
        );
        break;

      default:
        break;
    }
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps = {};
          const labelProps = {};

          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>All step Completed</Typography>

          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Box sx={{ flex: "1 1 auto" }} />
            <Button onClick={handleReset}>Generate Skill and Summary</Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          {renderForm()}
          <Box sx={{ display: "flex", flexDirection: "row", pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: "1 1 auto" }} />

            {/* <Button onClick={handleNext}>
              {activeStep === steps.length - 1 ? "Finish" : "Next"}
            </Button> */}
            {
              activeStep == steps.length -1 ? <Button onClick={handleSubmit}>Finish</Button> : <Button onClick={handleNext}>Next</Button>
            }
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
};

export default Form;
