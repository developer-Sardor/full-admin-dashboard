import { Avatar } from '@mui/joy'
import React from 'react'
import ProfileImg from "./assets/ozim.jpg"
const ProfileImgComp = () => {
  return (
    <div>
        <Avatar variant='outlined' src={ProfileImg}/>
    </div>
  )
}

export default ProfileImgComp