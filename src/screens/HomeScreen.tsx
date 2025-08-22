import React from "react";
import { View, Text, Button } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/types";
import { useTranslation } from "react-i18next";
import CustomText from "@components/common/CustomText";

type Props = NativeStackScreenProps<RootStackParamList, "Tabs">;

export default function HomeScreen({ navigation }: Props) {
  const { t } = useTranslation();
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Home Screen</Text>
      <CustomText weight="Regular" fontSize={18}>
        {t("home")}
      </CustomText>
      <Button
        title="Go to Details"
        onPress={() => navigation.navigate("Details", { itemId: 42 })}
      />
    </View>
  );
}
