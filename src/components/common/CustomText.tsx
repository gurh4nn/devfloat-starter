import React, { ReactNode } from "react";
import { Text, TextProps, TextStyle } from "react-native";

type Weight = "Regular" | "Medium" | "SemiBold" | "Bold";

interface CustomTextProps extends TextProps {
  children: ReactNode;
  weight?: Weight;
  fontSize?: number;
}

const CustomText: React.FC<CustomTextProps> = ({
  children,
  weight = "Regular",
  fontSize,
  style,
  ...props
}) => {
  const textStyle: TextStyle = {
    fontFamily: `Manrope-${weight}`,
    fontSize, 
  };

  return (
    <Text style={[textStyle, style]} {...props}>
      {children}
    </Text>
  );
};

export default CustomText;
