import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import {
  AutocompleteDropdown as AutocompleteDropdownBase,
  IAutocompleteDropdownProps,
  IAutocompleteDropdownRef,
} from 'react-native-autocomplete-dropdown';
import MaterialDesignIcons from '@react-native-vector-icons/material-design-icons';

import { useAppTheme } from '@app/hooks';
import { CustomTheme } from '@app/types';
import { Text } from 'react-native-paper';

const FIELD_HEIGHT = 56;
const SCAN_SIZE = 44;
const SCAN_INSET = (FIELD_HEIGHT - SCAN_SIZE) / 2;

// Colours from the design. Move these into your theme if you support dark mode.
const COLORS = {
  field: '#EEF1F7',
  muted: '#94A3B8',
  chevron: '#64748B',
  accent: '#2563EB',
  onAccent: '#FFFFFF',
};

interface AutocompleteDropdownProps
  extends Partial<IAutocompleteDropdownProps> {
  dataSet: any[];
  idKey: string;
  titleTemplate: string; // FIXME: change to a function to avoid silent errors
  selectedItem?: any;
  placeholder?: string;
  onSelectItem?: (item: any) => void;
  renderItem?: IAutocompleteDropdownProps['renderItem'];
  onChangeText?: (text: string) => void;
  onClear?: () => void;
  onScan?: () => void;
  inputContainerStyle?: ViewStyle;
}

const AutocompleteDropdown = ({
  dataSet,
  idKey,
  titleTemplate,
  selectedItem,
  placeholder = 'Search or scan MFR - Part #...',
  onSelectItem,
  onChangeText,
  onClear,
  onScan,
  inputContainerStyle,
  renderItem,
  controller,
  onOpenSuggestionsList,
  ...restProps
}: AutocompleteDropdownProps) => {
  const theme = useAppTheme();
  const styles = useStyles(theme);

  const dropdownRef = useRef<IAutocompleteDropdownRef | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [mapedDataSet, setMapedDataSet] = useState<
    { id: any; title: string }[]
  >([]);

  // Keep our own handle for the chevron, and still pass it to the caller.
  const handleController = useCallback(
    (instance: IAutocompleteDropdownRef | null) => {
      dropdownRef.current = instance;
      if (typeof controller === 'function') {
        controller(instance);
      } else if (controller) {
        controller.current = instance;
      }
    },
    [controller],
  );

  useEffect(() => {
    if (dataSet) {
      setMapedDataSet(mapDataSet(dataSet));
    }
  }, [dataSet]);

  const applyTemplate = (
    template: string,
    item: Record<string, any>,
  ): string => {
    return template.replace(/\${(.*?)}/g, (_, key) =>
      String(item[key] ?? '').trim(),
    );
  };

  const mapDataSet = (data: any[]) => {
    return data.map(item => ({
      ...item,
      id: item[idKey],
      title: applyTemplate(titleTemplate, item),
    }));
  };

  const handleChangeText = (text: string) => {
    onChangeText?.(text);
    if (!text) {
      onClear?.();
    }
  };

  return (
    <View>
      <AutocompleteDropdownBase
        clearOnFocus={false}
        closeOnBlur={true}
        closeOnSubmit={false}
        controller={handleController}
        onOpenSuggestionsList={opened => {
          setIsOpen(opened);
          onOpenSuggestionsList?.(opened);
        }}
        inputHeight={FIELD_HEIGHT}
        textInputProps={{
          placeholder,
          autoCorrect: false,
          autoCapitalize: 'none',
          placeholderTextColor: COLORS.muted,
          style: styles.input,
          keyboardType: 'visible-password',
        }}
        ItemSeparatorComponent={() => <View />}
        showClear={true}
        ClearIconComponent={
          <MaterialDesignIcons
            name="close"
            size={22}
            color={theme.colors.textMutedColor}
            testID="btn_autocompletedropdown_clear"
          />
        }
        // The built-in chevron always sits last, so draw it in the right-icon slot.
        showChevron={false}
        RightIconComponent={
          <MaterialDesignIcons
            name={isOpen ? 'chevron-up' : 'chevron-down'}
            size={26}
            color={COLORS.chevron}
          />
        }
        onRightIconComponentPress={() => {
          dropdownRef.current?.toggle();
          Keyboard.dismiss();
        }}
        debounce={600}
        flatListProps={{ keyboardDismissMode: 'none' }}
        onSelectItem={onSelectItem}
        initialValue={selectedItem}
        onChangeText={handleChangeText}
        onClear={() => {
          onChangeText?.('');
          onClear?.();
        }}
        dataSet={mapedDataSet}
        containerStyle={styles.container}
        inputContainerStyle={[styles.inputContainer, inputContainerStyle]}
        suggestionsListContainerStyle={styles.dropdownListContainer}
        rightButtonsContainerStyle={styles.rightButtons}
        suggestionsListTextStyle={styles.dropdownListItem}
        renderItem={
          renderItem ??
          (item => <Text style={styles.dropdownListItem}>{item.title}</Text>)
        }
        EmptyResultComponent={
          <Text style={styles.emptyResultText}>Nothing Found</Text>
        }
        {...restProps}
      />

      <Pressable
        onPress={onScan}
        style={({ pressed }) => [styles.scanButton, pressed && styles.pressed]}
        accessibilityRole="button"
        accessibilityLabel="Scan barcode"
        testID="btn_autocompletedropdown_scan">
        <MaterialDesignIcons
          name="barcode-scan"
          size={22}
          color={COLORS.onAccent}
        />
      </Pressable>
    </View>
  );
};

export default AutocompleteDropdown;

const useStyles = (theme: CustomTheme) => {
  return StyleSheet.create({
    container: {
      marginVertical: 0,
    },
    inputContainer: {
      backgroundColor: theme.colors.elevation.level2,
      borderRadius: FIELD_HEIGHT / 2,
      height: FIELD_HEIGHT,
       borderWidth: 1,
      borderColor: theme.colors.outline,
      alignItems: 'center',
      // leaves room for the scan button
      paddingRight: SCAN_SIZE + SCAN_INSET + 4,
    },
    input: {
      fontSize: 14,
      color: theme.colors.textColor,
      paddingLeft: 20,
      paddingRight: 8,
      fontFamily: 'Mulish-SemiBold',
    },
    rightButtons: {
      right: 0,
      gap: 2,
    },
    scanButton: {
      position: 'absolute',
      right: SCAN_INSET,
      top: SCAN_INSET,
      width: SCAN_SIZE,
      height: SCAN_SIZE,
      borderRadius: SCAN_SIZE / 2,
      backgroundColor: COLORS.accent,
      justifyContent: 'center',
      alignItems: 'center',
    },
    pressed: {
      opacity: 0.8,
    },
    dropdownListContainer: {
      backgroundColor: theme.colors.elevation.level1,
      borderRadius: 16,
      shadowColor: 'transparent',
      shadowOffset: { width: 0, height: 0 },
      shadowOpacity: 0,
      shadowRadius: 0,
      elevation: 1,
      borderWidth: 1,
      borderColor: theme.colors.outline,
    },
    dropdownListItem: {
      color: theme.colors.textColor,
      fontSize: 14,
      padding: 12,
      fontFamily: 'Mulish-SemiBold',
    },
    emptyResultText: {
      padding: 10,
      textAlign: 'center',
      color: theme.colors.textHintColor,
      fontFamily: 'Mulish-Bold',
    },
  });
};