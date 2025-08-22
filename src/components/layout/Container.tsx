import React, { ReactNode } from "react";
import { View, StyleSheet, ViewProps } from "react-native";

interface ContainerProps extends ViewProps {
  children: ReactNode;
}

const Container: React.FC<ContainerProps> = ({ children, style, ...props }) => {
  return (
    <View style={[styles.container, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#fff",
  },
});

export default Container;
