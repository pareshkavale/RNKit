import React, {useState} from 'react';
import {View} from 'react-native';

import AutocompleteDropdown from '@app/components/ui/AutocompleteDropdown';
import { Surface } from 'react-native-paper';

const products = [
  {id: '101', mfr: '3M', catalog: '130C'},
  {id: '102', mfr: 'ABB', catalog: 'ABC123'},
  {id: '103', mfr: 'SIEMENS', catalog: 'XYZ456'},
];

const Home = () => {
  const [searchText, setSearchText] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const handleBarcodeScan = () => {
    console.log('Open barcode scanner');
    // Navigate to your barcode scanner screen
  };

  const handleSelect = (item: any) => {
    if (item) {
      setSelectedProduct(item);
      console.log('Selected product:', item);
    }
  };

  const handleClear = () => {
    setSelectedProduct(null);
    setSearchText('');
  };

  return (
    <Surface elevation={1} style={{padding: 16}}>
      <AutocompleteDropdown
        dataSet={products}
        idKey="id"
        titleTemplate="${mfr} - ${catalog}"
        placeholder="Search product or scan barcode"
        onScan={() =>{}}
       
        onSelectItem={handleSelect}
        onChangeText={setSearchText}
        onClear={handleClear}
        debounce={400}
       
      />
    </Surface>
  );
};

export default Home;