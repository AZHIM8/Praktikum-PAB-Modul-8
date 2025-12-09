import React, { useState, useEffect } from "react";
import {
  Alert,
  Box,
  Heading,
  Text,
  FormControl,
  Modal,
  ModalBackdrop,
  AlertText,
  Fab,
  FabLabel,
  FabIcon,
  ArrowLeftIcon,
  ScrollView,
} from "@gluestack-ui/themed";
import { Alert as RNAlert } from "react-native";
import { Button, Input, Pilihan } from "../../components";
import BackFAB from "../../components/kecil/back_fab";
import { useNotes } from "../../context/NotesContext";

const EditNote = ({ route, navigation }) => {
  const { categories, userNotes, updateNote } = useNotes();
  const { noteId } = route.params || {};

  // Find the note to edit
  const noteToEdit = userNotes.find((note) => note.noteId === noteId);

  const [title, setTitle] = useState(noteToEdit?.title || "");
  const [content, setContent] = useState(noteToEdit?.content || "");
  const [status, setStatus] = useState(noteToEdit?.status || "");
  const [category, setCategory] = useState(noteToEdit?.category || "");

  const handleUpdate = () => {
    if (!title.trim()) {
      RNAlert.alert("Error", "Please enter a title");
      return;
    }
    if (!content.trim()) {
      RNAlert.alert("Error", "Please enter content");
      return;
    }
    if (!status) {
      RNAlert.alert("Error", "Please select a status");
      return;
    }
    if (!category) {
      RNAlert.alert("Error", "Please select a category");
      return;
    }

    // Update note
    updateNote(noteId, { title, content, status, category });
    
    // Navigate back
    navigation.goBack();
    
    RNAlert.alert("Success", "Task updated successfully!");
  };

  return (
    <Box flex={1} backgroundColor="$white">
      <ScrollView showsVerticalScrollIndicator={false}>
        <Box pb={"$32"}>
          <BackFAB />

          <Box
            shadowColor="$black"
            shadowOffset={{ width: 0, height: 2 }}
            shadowOpacity={"$25"}
            shadowRadius={"$3.5"}
            elevation={"$5"}
            backgroundColor="$white"
            borderRadius={"$md"}
            mt={"$20"}
            mx={"$3"}
            px={"$3"}
            pt={"$2"}
          >
            <Heading size="2xl" color="$black">
              Edit Your Task!
            </Heading>

            <Text size="sm" color="$black" my={"$1"}>
              Having a mistake? An edit got you covered!
            </Text>

            <FormControl pb={"$4"}>
              <Input
                label={"Title"}
                width={"$full"}
                height={"$10"}
                value={title}
                onChangeText={(value) => setTitle(value)}
              />

              <Input
                textarea={true}
                label="Content"
                width={"$full"}
                height={"$32"}
                value={content}
                onChangeText={(value) => setContent(value)}
              />

              <Pilihan
                label="Status"
                datas={["Active", "Inactive"]}
                selectedValue={status}
                onValueChange={(value) => setStatus(value)}
              />

              <Pilihan
                label="Category"
                datas={categories}
                selectedValue={category}
                onValueChange={(value) => setCategory(value)}
              />

              <Box mt={"$5"}>
                <Button
                  type="text"
                  title="Update"
                  padding={10}
                  onPress={handleUpdate}
                />
              </Box>
            </FormControl>
          </Box>
        </Box>
      </ScrollView>
    </Box>
  );
};

export default EditNote;
