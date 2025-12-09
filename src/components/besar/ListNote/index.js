import React from "react";
import { Text, Pressable, Box, VStack, HStack, Heading } from "@gluestack-ui/themed";
import { Alert } from "react-native";
import { IconDelete, IconEdit } from "../../../assets";
import { useNavigation } from "@react-navigation/native";

const ListNote = ({ judul, isi, tanggal, status, category, noteId, deleteNote }) => {
  const navigation = useNavigation();

  const handleEditClick = () => {
    navigation.navigate("EditNote", {
      judul,
      isi,
      category,
      status,
      noteId,
    });
  };

  const handleDeleteClick = () => {
    if (deleteNote) {
      Alert.alert(
        "Delete Task",
        "Are you sure you want to delete this task?",
        [
          {
            text: "Cancel",
            style: "cancel"
          },
          {
            text: "Delete",
            style: "destructive",
            onPress: () => {
              deleteNote(noteId);
              Alert.alert("Success", "Task deleted successfully!");
              navigation.replace("MainApp");
            }
          }
        ]
      );
    } else {
      console.error("deleteNote function is not provided.");
    }
  };

  return (
    <Box
      shadowColor="$black"
      shadowOffset={{ width: 0, height: 2 }}
      shadowOpacity={"$25"}
      shadowRadius={"$3.5"}
      elevation={"$5"}
      backgroundColor="$white"
      padding={"$2"}
      width={"$full"}
      borderRadius={"$xl"}
      flexDirection="row"
      justifyContent="space-between"
      alignItems="center"
      my={"$2"}
      px={"$5"}
      py={"$3"}
    >
      <VStack>
        <Heading size="2xl">{judul}</Heading>
        <Text size="md" maxWidth={"$64"}>
          {isi}
        </Text>
        <Box
          shadowColor="$black"
          shadowOffset={{ width: 0, height: 2 }}
          shadowOpacity={"$25"}
          shadowRadius={"$3.5"}
          elevation={"$5"}
          backgroundColor="$green700"
          borderRadius={"$lg"}
          py={"$2"}
          px={"$3"}
          alignItems="center"
          justifyContent="center"
          mt={"$3"}
        >
          <Text color="$white" fontWeight="$bold">
            {status}
          </Text>
        </Box>
      </VStack>
      <HStack>
        <Pressable onPress={handleEditClick}>
          <IconEdit />
        </Pressable>
        <Pressable onPress={handleDeleteClick}>
          <IconDelete />
        </Pressable>
      </HStack>
    </Box>
  );
};

export default ListNote;