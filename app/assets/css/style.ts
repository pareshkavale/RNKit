import { StyleSheet } from 'react-native';

const globalStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  layoutContainer: {
    paddingHorizontal: 15,
    paddingTop: 12,
    flex: 1,
  },
  logoContainer: {
    flex: 2,
    alignItems: 'center',
    paddingBottom: 65,
    justifyContent: 'flex-end',
  },
  formContainer: {
    flex: 4,
  },
  formInnerContainer: {
    flex: 1,
    borderTopRightRadius: 50,
  },
  headerTitle: {
    fontSize: 15,
    textAlign: 'center',
  },
  subHeading: {
    fontSize: 16,
    textAlign: 'center',
  },
  formLayout: {
    paddingTop: 25,
    paddingHorizontal:20,
    width: '100%',
  },
  inputView: {
    width: '100%',
    marginBottom: 12,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerStyle: {
    flexDirection: 'row',
    marginVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  dividerText: {
    fontSize: 14,
    fontWeight: '600',
  },
  barcodeIcon: {
    width: 30,
    height: 30,
    tintColor: '#fff',
  },

  tileContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 15,
  },

  backdrop: {backgroundColor: 'rgba(0, 0, 0, 0.5)'},

  textCenter: {textAlign: 'center'},
  bold: {fontWeight: 'bold'},

  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowXcenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rowSpaceBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flexColumn: { flexDirection: 'column' },
  justifyEnd: { justifyContent: 'flex-end' },
  justifyStart: { justifyContent: 'flex-start' },
  justifyCenter: { justifyContent: 'center' },
  justifyAround: { justifyContent: 'space-around' },
  justifyBetween: { justifyContent: 'space-between' },
  justifyEvenly: { justifyContent: 'space-evenly' },
  alignStart: { alignItems: 'flex-start' },
  alignCenter: { alignItems: 'center' },
  alignEnd: { alignItems: 'flex-end' },
  alignStretch: { alignItems: 'stretch' },
  alignSelfStart: { alignSelf: 'flex-start' },
  alignSelfCenter: { alignSelf: 'center' },
  alignSelfEnd: { alignSelf: 'flex-end' },
  alignSelfStretch: { alignSelf: 'stretch' },
  flexWrap: { flexWrap: 'wrap' },

  border0: { borderWidth: 0 },
  border1: { borderWidth: 1 },

  rounded0: { borderRadius: 0 },
  rounded4: { borderRadius: 4 },
  rounded6: { borderRadius: 6 },

  flex1: { flex: 1 },
  flex2: { flex: 2 },
  flex3: { flex: 3 },
  flex4: { flex: 4 },
  flex5: { flex: 5 },
  flex6: { flex: 6 },
  flex7: { flex: 7 },
  flex8: { flex: 8 },
  flex9: { flex: 9 },

  gap2: { gap: 2 },
  gap5: { gap: 5 },
  gap8: { gap: 8 },
  gap10: { gap: 10 },

  //font sizes

  fs9:{fontSize:9},
  fs10:{fontSize:10},
  fs11:{fontSize:11},
  fs12:{fontSize:12},
  fs13:{fontSize:13},
  fs14:{fontSize:14},
  fs15:{fontSize:15},


  // Width Styles

  w25: { width: 25 },
  w30: { width: 30 },
  w50: { width: 50 },
  w75: { width: 75 },
  w100: { width: 100 },
  w125: { width: 125 },

  // Margin Horizontal Spacing styles
  mx0:{marginHorizontal:0},
  mx5: { marginHorizontal: 5 },
  mx10: { marginHorizontal: 10 },
  mx15: { marginHorizontal: 15 },
  mx20: { marginHorizontal: 20 },

  // Margin Horizontal Spacing styles

  my5: { marginVertical: 5 },
  my10: { marginVertical: 10 },
  my15: { marginVertical: 15 },
  my20: { marginVertical: 20 },

  // Margin Left Spacing Styles

  ml3: { marginLeft: 3 },
  ml5: { marginLeft: 5 },
  ml10: { marginLeft: 10 },
  ml15: { marginLeft: 15 },

  // Margin Right Spacing Styles

  mr2: { marginRight: 2 },
  mr4: { marginRight: 4 },
  mr5: { marginRight: 5 },
  mr7: { marginRight: 7 },
  mr10: { marginRight: 10 },
  mr12: { marginRight: 12 },
  mr15: { marginRight: 15 },

  // Margin Top Spacing Styles

  mt5: { marginTop: 5 },
  mt10: { marginTop: 10 },
  mt15: { marginTop: 15 },
  mt20: { marginTop: 20 },

  // Margin Bottom Spacing Styles
  mb3: { marginBottom: 3 },
  mb5: { marginBottom: 5 },
  mb8: { marginBottom: 8 },
  mb10: { marginBottom: 10 },
  mb15: { marginBottom: 15 },
  mb20: { marginBottom: 20 },
  mb25: { marginBottom: 25 },

  // Padding Horizontal Spacing styles

  px5: { paddingHorizontal: 5 },
  px10: { paddingHorizontal: 10 },
  px15: { paddingHorizontal: 15 },
  px20: { paddingHorizontal: 20 },

  // Padding Vertical Spacing styles

  py5: { paddingVertical: 5 },
  py10: { paddingVertical: 10 },
  py15: { paddingVertical: 15 },
  py20: { paddingVertical: 20 },
});

export default globalStyles;
