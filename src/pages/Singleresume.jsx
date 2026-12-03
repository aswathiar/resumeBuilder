import { Box, Button, Grid, Modal, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Preview from "../components/Preview";
import { HiDocumentDownload } from "react-icons/hi";
import { MdEditDocument } from "react-icons/md";
import { FaBackward } from "react-icons/fa";
import TextField from "@mui/material/TextField";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import jobRole from "../assets/jobRole.json";
import summaries from "../assets/summaries.json";
import jobSkills from "../assets/jobSkills.json";


const Singleresume = () => {
  const { id } = useParams();
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [singleData, setSingleData] = useState({
   fullName:'',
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
  });
  const [newSkill,setNewSkill]=useState('')

  useEffect(() => {
    getSingleResume();
  }, []);

  const getSingleResume = async () => {
    try {
      let apiResponse = await axios(` https://resumebuilderbe-3e1y.onrender.com/${id}`);
      if (apiResponse.status == 200) {
        console.log(apiResponse);
        setSingleData(apiResponse.data);
      } else {
        toast.error("Api call failed,could not fetch data");
      }
    } catch (error) {
      console.log(error);
      toast.error("Api call failed");
    }
  };

  const onJobRoleSelect = (role) => {
    setSingleData({
      ...singleData,
      summary: summaries[role],
      skills: jobSkills[role],
      jobRole: role,
    });
  };
const onAddClick =()=>{
  setSingleData({...singleData,skill:[...singleData.skill,newSkill]})
}

const onUpdateClick = async ()=>{
  try {
    let apiResponse = await axios.put(` https://resumebuilderbe-3e1y.onrender.com/${singleData.id}`,singleData)
    if (apiResponse.status==200) {
      toast.success("successfully updated")
      setOpen(false)
      getSingleResume();
      
    }else{
      toast.error("updation failed")
    }
  } catch (error) {
    console.log(error);
    toast.error('api call failed')
    
  }
}
  return (
    <Box>
      <Box sx={{ mx: 40, my: 10 }}>
        <Box>
          <Button sx={{ fontSize: 50 }}>
            <HiDocumentDownload />
          </Button>
          <Button onClick={handleOpen} sx={{ fontSize: 50 }}>
            <MdEditDocument />
          </Button>
          <Button sx={{ fontSize: 50 }}>
            <FaBackward />
          </Button>
        </Box>
        <Preview resumeData={singleData} />
      </Box>
      <Box>
        <Modal
          open={open}
          onClose={handleClose}
          aria-labelledby="modal-modal-title"
          aria-describedby="modal-modal-description"
        >
          <Box
            sx={{
              position: "absolute",
              top: "20%",
              left: "27%",
              right: "25%",
              width: 600,
              bgcolor: "white",
              boxShadow: 24,
              p: 4,
              borderRadius: 2,
              maxHeight: "50vh",
              overflow: "auto",
            }}
          >
            <Typography
              sx={{ fontWeight: "bold" }}
              id="modal-modal-title"
              variant="p"
              component="p"
            >
              Edit Resume Details
            </Typography>
            <Typography
              sx={{ mt: 2, fontWeight: "bold" }}
              id="modal-modal-title"
              variant="h6"
              component="h2"
            >
              Personal Deatils
            </Typography>
            <TextField
              sx={{ mt: 0, width: "100%" }}
              label="Full Name"
              variant="standard"
              value={singleData.fullName}
              onChange={(e)=>setSingleData({...singleData,fullName:e.target.value})}
            />
            <TextField
              sx={{ mt: 2, width: "100%" }}
              label="Location"
              variant="standard"
              value={singleData.location}
              onChange={(e)=>({...singleData,location:e.target.value})}
            />
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">Job Role</InputLabel>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                label="Job Role"
                value={singleData.jobRole}
                onChange={(e) => onJobRoleSelect(e.target.value)}
              >
                {jobRole.jobRoles.map((eachJob, index) => (
                  <MenuItem value={eachJob} key={index}>
                    {eachJob}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Typography
              sx={{ mt: 2, fontWeight: "bold" }}
              id="modal-modal-title"
              variant="h6"
              component="h2"
            >
              Contact Deatils
            </Typography>

            <TextField
              sx={{ mt: 0, width: "100%" }}
              label="Email"
              variant="standard"
              value={singleData.email}
              onChange={(e)=>setSingleData({...singleData,email:e.target.value})}
            />
            <TextField
              sx={{ mt: 2, width: "100%" }}
              label="Contact number"
              variant="standard"
              value={singleData.contactNumber}
              onChange={(e)=>setSingleData({...singleData,contactNumber:e.target.value})}
            />
            <TextField
              sx={{ mt: 2, width: "100%" }}
              label="Linkedin Link"
              variant="standard"
              value={singleData.linkedInLink}
              onChange={(e)=>setSingleData({...singleData,linkedInLink:e.target.value})}
            />
            <TextField
              sx={{ mt: 2, width: "100%" }}
              label="Github Link"
              variant="standard"
              value={singleData.gitHubLink}
              onChange={(e)=>setSingleData({...singleData,gitHubLink:e.target.value})}
            />

            <Typography
              sx={{ mt: 2, fontWeight: "bold" }}
              id="modal-modal-title"
              variant="h6"
              component="h2"
            >
              Educational Deatils
            </Typography>

            <TextField
              sx={{ mt: 0, width: "100%" }}
              label="Bachelor's Degree"
              variant="standard"
              value={singleData.degree}
              onChange={(e)=>setSingleData({...singleData,degree:e.target.value})}
            />
            <TextField
              sx={{ mt: 2, width: "100%" }}
              label="University/College Name"
              variant="standard"
              value={singleData.university}
              onChange={(e)=>setSingleData({...singleData,university:e.target.value})}
            />
            <TextField
              sx={{ mt: 2, width: "100%" }}
              label="Year of Graduation"
              variant="standard"
              value={singleData.year}
              onChange={(e)=>setSingleData({...singleData,year:e.target.value})}
            />
            <Typography
              sx={{ mt: 2, fontWeight: "bold" }}
              id="modal-modal-title"
              variant="h6"
              component="h2"
            >
              Skills
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", mt: 1 }}>
              <TextField
              onChange={(e)=>setNewSkill(e.target.value)}
              value={newSkill}
                sx={{ width: "80%" }}
                label="Add a skill"
                variant="outlined"
              />
              <Button onClick={onAddClick} sx={{ border: "none", textDecoration: "none" }}>
              add 
              </Button>
            </Box>
            <Typography
              sx={{ mt: 2, mb: 3, fontWeight: "bold" }}
              id="modal-modal-title"
              variant="p"
              component="p"
            >
              Added skills:
            </Typography>
            <Typography sx={{mb:2}}> {
                 (singleData?.skill || []).map((eachSkill, index) => (
                   <Button sx={{m:1}} variant="contained" key={index}>
                     {eachSkill}
                   </Button>
                 ))
               }</Typography>

            <Typography
              sx={{ mt: 2, fontWeight: "bold" }}
              id="modal-modal-title"
              variant="h6"
              component="h2"
            >
              Summary
            </Typography>
            <TextField
              sx={{ mt: 0, width: "100%" }}
              label="Summary"
              variant="standard"
               value={singleData.summary}
              onChange={(e)=>setSingleData({...singleData,summary:e.target.value})}
            />
            <Button onClick={onUpdateClick} sx={{ border: 1, bgcolor: "green", color: "white", mt: 2 }}>
              Update
            </Button>
          </Box>
        </Modal>
      </Box>
    </Box>
  );
};

export default Singleresume;