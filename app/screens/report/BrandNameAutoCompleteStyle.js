import { StyleSheet, Platform } from 'react-native'
import DeviceInfo from 'react-native-device-info'
import { windowHeight } from 'app/constants/Layout'

const inputStyle = Platform.select({
  android: {
    paddingTop: 0,
    paddingBottom: 0,
    textAlignVertical: 'center',
  },
  ios: {},
})

const MARGIN_BOTTOM = DeviceInfo.hasNotch() ? 25 : 10

export default StyleSheet.create({
  rowWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginVertical: 10,
  },
  buttonCollapse: {
    position: 'absolute',
    bottom: MARGIN_BOTTOM,
    marginBottom: 0,
  },
  useBtn: {
    width: '100%',
    paddingTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  useBtnText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#6492dd',
  },
  useBtnTextView: {
    borderBottomWidth: 1,
    borderColor: '#6492dd',
  },
  selectedText: {
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#12162D',
  },
  inputContainerStyle: {
    borderWidth: null,
  },
  modalRoot: {
    marginHorizontal: 0,
    justifyContent: 'flex-end',
  },
  modalTop: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 16,
    position: 'relative',
  },
  modalLabel: {
    fontFamily: 'Quicksand-Medium',
    fontSize: 20,
    color: '#12162D',
  },
  modalContent: {
    flex: 1,
    width: '100%',
  },
  modalBottom: {
    width: '100%',
    marginBottom: 20,
  },
  modalBack: {
    position: 'absolute',
    left: 0,
    top: 3,
  },
  modal: {
    height: windowHeight - (DeviceInfo.hasNotch() ? 60 : 80),
    flex: Platform.OS === 'android' ? 1 : 0,
    borderRadius: 10,
    alignItems: 'center',
    position: 'relative',
    marginBottom: DeviceInfo.hasNotch() ? -25 : 0,
    backgroundColor: '#F3F5F9',
    padding: 22,
  },
  listItemTxt: {
    fontSize: 14,
    textTransform: 'capitalize',
  },
  listItem: {
    paddingHorizontal: 16,
    paddingVertical: 5,
  },
  brandInputFrame: {
    backgroundColor: 'white',
    marginTop: 8,
    width: '100%',
    height: 44,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#EDEFF4',
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 16,
    paddingRight: 16,
    alignItems: 'stretch',
  },
  brandTextInput: {
    flex: 1,
    fontFamily: 'MaisonNeue-Medium',
    fontSize: 14,
    color: '#5E5F71',
    ...inputStyle,
  },
  button: {
    position: 'absolute',
    bottom: 20,
    width: '100%',
  },
})
