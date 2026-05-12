import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { TextInput, HelperText, useTheme } from 'react-native-paper';

export const InputField = ({
  label,
  value,
  onChangeText,
  onBlur,
  error,
  touched,
  keyboardType = 'default',
  placeholder,
  ...props
}) => {
  const theme = useTheme();
  const hasError = Boolean(error && touched);

  return (
    <View style={styles.container}>
      <TextInput
        label={label}
        value={value}
        onChangeText={onChangeText}
        onBlur={onBlur}
        mode="outlined"
        keyboardType={keyboardType}
        error={hasError}
        placeholder={placeholder}
        style={styles.input}
        outlineColor={theme.colors.disabled}
        activeOutlineColor={theme.colors.primary}
        {...props}
      />
      {hasError && (
        <HelperText type="error" visible={hasError} style={styles.errorText}>
          {error}
        </HelperText>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#FFFFFF',
  },
  errorText: {
    marginTop: -4,
  },
});
