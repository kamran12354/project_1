import { Box, Button, Heading, HStack, IconButton, Input, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, useColorModeValue, VStack } from '@chakra-ui/react';
import  { useState } from 'react'
import { useToast } from "@chakra-ui/react";
import { useProductStore } from '../store/product';

const ProductCard = ({product}) => {
     const [updatedProduct,setUpdatedProduct]=useState(product);
    const textColor = useColorModeValue("gray.600","gray.200");
    const bg= useColorModeValue("white","gray.800")

    const {deleteProduct,updateProduct}=useProductStore()
    const toast=useToast()
   
    const handleDeleteProduct = async(pid) =>{
      const {success,message} = await deleteProduct (pid)

      if(!success){
        toast({
          title:"Error",
          description:"message",
          status:"error",
          duration:3000,
          isClosable:true,

        })
      }else{
           toast({
          title:"success",
          description:"message",
          status:"success",
          duration:3000,
          isClosable:true,

        });
      }

    };

    
    const handleUpdateProduct = async (pid,updatedProduct)=>{
     const {success,message}= await updateProduct(pid,updatedProduct);
      onClose();
      if(!success){
        toast({
          title:"Error",
          description:"message",
          status:"error",
          duration:3000,
          isClosable:true,

        })
      }else{
           toast({
          title:"success",
          description:"product Update succcessfully",
          status:"success",
          duration:3000,
          isClosable:true,

        });
      } 

    }
   
  return (
  <Box
   shadow="lg"
   rounded="lg"
   overflow="hidden"
   transition="all 0.3s"
   _hover={{transform:"translateY(-5px)", shadow:"xl"}}
   bg={bg}
   >
   <Image src={Product.image} alt={product.name} h={48} w="full" objectFit="cover"/>

  <Box p={4}>
    <Heading as="h3" size="md" mb={2}>
    {product.name}
    </Heading>

    <Text fontWeight="bold" fontSize="xl" color={"textColor"} mb={4}>
     ${product.price}
    </Text>

    <HStack>
        <IconButton icon={<EditIcon/>} 
         onClick={onOpen}
        colorScheme='Blue'/>
        <IconButton icon={<DeleteIcon/>}
         onClick={()=>handleDeleteProduct (product._id)}
          colorScheme='red ' />
    </HStack>
  </Box>

   <Modal isOpen={isOpen} onClose={onClose}>
    <ModalOverlay/>

    <ModalContent>

      <ModalHeader>Updata product</ModalHeader>
      <ModalCloseButton/>
      <ModalBody>

     <VStack spacing={4}>
      <Input
      placeholder='product name'
      name="name"
      value={updatedProduct.name}
      onChange={(e)=> setUpdatedProduct({...updatedProduct,name: e.target.value})}
      />
      
       <Input
      placeholder='price'
      name="price"
      type='number'
         value={updatedProduct.price}
               onChange={(e)=> setUpdatedProduct({...updatedProduct,price: e.target.value})}
      />
       
       <Input
      placeholder='image URL'
      name="image"
         value={updatedProduct.image}
               onChange={(e)=> setUpdatedProduct({...updatedProduct,image: e.target.value})}
      />


     </VStack>

      </ModalBody>

      <ModalFooter>
       <Button colorScheme='blue' mr={3}
       onClick={()=>handleUpdateProduct(product._id,updatedProduct)} >
        Update
       </Button>
       <Button variant="ghost" onClick={onClose}>
         Cancle
       </Button>
      </ModalFooter>

    </ModalContent>
   </Modal>

  </Box>
  )
}

export default ProductCard;
