import { Text, Pressable, View } from "@gluestack-ui/themed";
import React from "react";

const Button = ({ padding, title, onPress, fontSize }) => {
  return (
    <Pressable
      padding={padding}
      onPress={onPress}
      backgroundColor="$green700"
      borderRadius={"$lg"}
      alignItems="center"
      justifyContent="center"
    >
      <Text
        color="$white"
        fontSize={fontSize}
        fontWeight="bold"
      >
        {title}
      </Text>
    </Pressable>
  );
};

export default Button;