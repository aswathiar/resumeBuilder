import { Box, Button, Paper, Typography } from "@mui/material";
import React from "react";
import Divider from '@mui/material/Divider';


const Preview = ({resumeData}) => {
  return (
    <Box>
      <Paper elevation={2} sx={{p:3}}>
        <Typography variant="h5">{resumeData?.fullName}</Typography>
        <Typography  sx={{ mt: 1 }}>
          Phone:{resumeData?.contactNumber}
        </Typography>
        <Typography sx={{ mt: 1 }} >Email: {resumeData?.email}</Typography>
        <Typography sx={{ mt: 1 }} >LinkedIn:{resumeData?.linkedInLink}</Typography>
        <Typography sx={{ mt: 1 }} >Github:{resumeData?.gitHubLink}</Typography>
        <Typography sx={{ mt: 1 }} >Location:{resumeData?.location}</Typography>
        <Divider/>
        <Typography sx={{ mt: 1 }} variant="h6">Proffesional summary</Typography>
       <Typography sx={{mt:1}}variant="p">{resumeData?.summary}</Typography>
         <Divider/>
          
          <Typography sx={{ mt: 1 }} variant="h6">
  Technical Skills
</Typography>

{
  (resumeData?.skill || []).map((eachSkill, index) => (
    <Button key={index}>
      {eachSkill}
    </Button>
  ))
}
          <Divider/>
          <Typography sx={{m:1}} variant="h6" >Education</Typography>
          <Typography sx={{m:1}} >Bachelor&apos;s Degree in:{resumeData?.degree}</Typography>
          <Typography sx={{m:1}} >University/College Name:{resumeData?.university}</Typography>
          <Typography sx={{m:1}} >Year of Graduation:{resumeData?.year}</Typography>
      </Paper>

    </Box>
  );
};

export default Preview;
