import React from "react";
import { Box, Text, Image, VStack, ScrollView } from "@gluestack-ui/themed";
import { Button } from "../../components";

const Profile = ({ navigation }) => {
  return (
    <Box
      flex={1}
      mx="$5"
      mt="$20"
      backgroundColor="$blueGray100"
      flexDirection="column"
    >
      <ScrollView>
        {/* Bagian Foto & Nama */}
        <VStack width="$full" mb="$10" backgroundColor="$blueGray100">
          <Image
            source={require("../../assets/images/avatar.png")}
            size="2xl"
            borderRadius="$full"
            alignSelf="center"
            alt="Foto Profil"
          />

          <Text
            fontSize="$xl"
            fontWeight="$bold"
            alignSelf="center"
            marginTop="$5"
          >
            Nama User
          </Text>
        </VStack>

        {/* Card Data Diri */}
        <Box
          bgColor="$white"
          p="$5"
          borderRadius="$xl"
          shadowColor="$black"
          shadowOffset={{ width: 0, height: 2 }}
          shadowOpacity="$25"
          shadowRadius="$3.5"
          justifyContent="space-evenly"
        >
          <Text color="$black" fontWeight="$bold" fontSize="$xl">
            Data Diri
          </Text>

          {/* Email */}
          <Box mt="$5">
            <Text color="$black" fontSize="$sm">
              Email
            </Text>
            <Text color="$black" fontSize="$xl" mt="$2">
              Lorem Ipsum
            </Text>
          </Box>

          {/* Nomor Ponsel */}
          <Box mt="$5">
            <Text color="$black" fontSize="$sm">
              Nomor Ponsel
            </Text>
            <Text color="$black" fontSize="$xl" mt="$2">
              Lorem Ipsum
            </Text>
          </Box>
        </Box>

        {/* Tombol Logout / Login */}
        <Button
          type="text"
          title="Login"
          padding="$3"
          onPress={() => navigation.navigate("Login")}
        />
      </ScrollView>
    </Box>
  );
};

export default Profile;
