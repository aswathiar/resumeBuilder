import { Box, Button, Grid, Stack, Typography } from '@mui/material'
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import Preview from '../components/Preview'
import { Link } from 'react-router-dom'




const Alldownloades = () => {
  const [resumeData,setResumeData]=useState([])

  useEffect(()=>{getAllData()
  },[])

  const getAllData = async()=>{
    try {
      let apiResponse = await axios.get('  https://resumebuilderbe-3e1y.onrender.com')
      if (apiResponse.status==200) {
        setResumeData(apiResponse.data)
      }else{
        toast.error('something went wrong while fetching data')
      }
    } catch (error) {
      console.log(error);
      toast.error('something went wrong while fetching data')
      
    }
  }
  return (
    
    <Box sx={{m:12}}>
      <Stack direction={'row'}sx={{justifyContent:'space-between'}}>
        <Box>
          <Typography variant='h5'>All Downloads Resume Details</Typography>
          <Typography variant='p'>Total download resume from our site is</Typography>
        </Box>
        <Button variant='contained'>View in chart</Button>
      </Stack>
      <Grid container spacing={4} sx={{mt:5}}>
        {
          resumeData?.map((eachData)=>(
          <Grid as={Link} to={`/${eachData.id}/resume`} sx={{textDecoration:'none'}} size={4}>
            <Preview resumeData={eachData}/>
          </Grid>
          ))
        }
      </Grid>
    </Box>
  )
}

export default Alldownloades
