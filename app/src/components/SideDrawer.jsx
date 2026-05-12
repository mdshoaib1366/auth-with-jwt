import {
  Box,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay
} from '@chakra-ui/react'
import Sidenav from './Sidenav'

export default function SideDrawer({isOpen, onClose}){

  return (
    <>
      <Drawer
        isOpen={isOpen}
        placement='left'
        onClose={onClose}
      >
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
        
          <DrawerBody>
            <Box><Sidenav /></Box>
          </DrawerBody>

        </DrawerContent>
      </Drawer>
    </>
  )
}