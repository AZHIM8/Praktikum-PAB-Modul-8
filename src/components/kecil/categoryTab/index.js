import React from 'react'
import { Text, Pressable } from "@gluestack-ui/themed"

const CategoryTab = ({ padding, title, onPress, fontSize, margin }) => {
  return (
    <Pressable
      padding={padding || "$3"}
      margin={margin || "$1"}
      onPress={onPress}
      backgroundColor="$blue100" 
      borderRadius={"$full"}
      alignItems="center"
      justifyContent="center"
    >
      <Text
        color="$blue700" 
        fontSize={fontSize || "$sm"}
        fontWeight="medium"
      >
        {title}
      </Text>
    </Pressable>
  )
}
export default CategoryTab;