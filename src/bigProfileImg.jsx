import BigProfileImg from "./assets/ozim.jpg"
import { AspectRatio, IconButton, Stack } from '@mui/joy'
import EditRoundedIcon from '@mui/icons-material/EditRounded'

const BigProfileImgComp = () => {
  return (
    <div>

         
                    <Stack direction="column" spacing={1}>
                      <AspectRatio
                        ratio="1"
                        maxHeight={200}
                        sx={{ flex: 1, minWidth: 120, borderRadius: '100%' }}
                      >
                        <img
                          src={BigProfileImg}
                          loading="lazy"
                          alt=""
                        />
                      </AspectRatio>
                      <IconButton
                        aria-label="upload new picture"
                        size="sm"
                        variant="outlined"
                        color="neutral"
                        sx={{
                          bgcolor: 'background.body',
                          position: 'absolute',
                          zIndex: 2,
                          borderRadius: '50%',
                          left: 100,
                          top: 170,
                          boxShadow: 'sm',
                        }}
                      >
                        <EditRoundedIcon/>
                      </IconButton>
                    </Stack>

    </div>
  )
}

export default BigProfileImgComp