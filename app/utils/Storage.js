import AsyncStorage from '@react-native-async-storage/async-storage'
import * as Keychain from 'react-native-keychain'

const KEY_SEARCH_KEYWORD = 'search_keyword'
const AGE_CONFIRM = 'age'
const WALK_THROUGH = 'walk_through'
const USER = 'user'
const MY_RATINGS_PROMPT_SHOWN = 'my_ratings_prompt_shown'
const OUR_RATINGS_MODAL_SHOWN = 'our_ratings_modal_shown'
const KEYWORD_RATINGS_MODAL_SHOWN = 'keyword_ratings_modal_shown'
const IN_COMPLETE_YOUR_PROFILE_FLOW = 'in_complete_your_profile_flow'
const ALREADY_REQUEST_LOCATION_PERMISSION = 'already_request_location_permission'
const FIRST_OPEN = 'first_open'
const SORT_BY_GOAL_PROMPT_SHOWN = 'sort_by_goal_prompt_shown'
const TIMESTAMP_OF_LAST_GET_PROFILE = 'timestamp_of_last_get_profile'
const DEFAULT_FILTER_SHOWN = 'default_filter_shown'
const CURRENT_LOCATION = 'current_location'
const CON_FOR_EXP = 'CongratulateForExperience'

export const setWalkThrough = async () => {
  try {
    return await AsyncStorage.setItem(WALK_THROUGH, 'true')
  } catch (error) {
    return null
  }
}

export const checkWalkThrough = async () => {
  try {
    return (await AsyncStorage.getItem(WALK_THROUGH)) == 'true'
  } catch (error) {
    return false
  }
}

export const setAgeConfirm = async () => {
  try {
    return await AsyncStorage.setItem(AGE_CONFIRM, 'true')
  } catch (error) {
    return null
  }
}

export const checkAgeConfirm = async () => {
  try {
    return (await AsyncStorage.getItem(AGE_CONFIRM)) == 'true'
  } catch (error) {
    return false
  }
}

export const setToken = async token => {
  try {
    // N/A is used here because 2 fields are required by the library and we have only 1 field
    return await Keychain.setGenericPassword(token, 'N/A')
  } catch (error) {
    console.log('[LogError]===', 'setToken failed', error.message, '===LOG_ERROR_END')

    return null
  }
}

export const getToken = async () => {
  try {
    const credentials = await Keychain.getGenericPassword()
    if (credentials) {
      return credentials.username
    }
  } catch (error) {
    console.log('[LogError]===', 'getToken failed', error.message, '===LOG_ERROR_END')

    return null
  }
}

export const removeToken = async props => {
  try {
    await Keychain.resetGenericPassword()
    props && props.navigation.navigate('AuthLoading')
  } catch (error) {
    console.log('[LogError]===', 'removeToken failed', error.message, '===LOG_ERROR_END')
  }
}

export const setSearchKeywords = async keywords => {
  try {
    return await AsyncStorage.setItem(KEY_SEARCH_KEYWORD, JSON.stringify(keywords))
  } catch (error) {
    return null
  }
}

export const getSearchKeywords = async () => {
  try {
    return JSON.parse(await AsyncStorage.getItem(KEY_SEARCH_KEYWORD))
  } catch (error) {
    return null
  }
}

export const removeSearchKeywords = async () => {
  try {
    await AsyncStorage.removeItem(KEY_SEARCH_KEYWORD)
  } catch (error) {
    console.log(error)
  }
}

export const saveUser = async user => {
  try {
    return await AsyncStorage.setItem(USER, JSON.stringify(user))
  } catch (error) {
    return null
  }
}

export const getUser = async () => {
  try {
    return JSON.parse(await AsyncStorage.getItem(USER))
  } catch (error) {
    return null
  }
}

export const removeUser = async () => {
  try {
    await AsyncStorage.removeItem(USER)
  } catch (error) {
    console.log(error)
  }
}

export const setMyRatingsPromptShown = async () => {
  try {
    return await AsyncStorage.setItem(MY_RATINGS_PROMPT_SHOWN, 'true')
  } catch (error) {
    return null
  }
}

export const checkMyRatingsPromptShown = async () => {
  try {
    return (await AsyncStorage.getItem(MY_RATINGS_PROMPT_SHOWN)) == 'true'
  } catch (error) {
    return false
  }
}

export const setDefaultFilterShown = async () => {
  try {
    return await AsyncStorage.setItem(DEFAULT_FILTER_SHOWN, 'true')
  } catch (error) {
    return null
  }
}

export const checkDefaultFilterShown = async () => {
  try {
    return (await AsyncStorage.getItem(DEFAULT_FILTER_SHOWN)) == 'true'
  } catch (error) {
    return false
  }
}

export const removeDefaultFilterShown = async () => {
  try {
    await AsyncStorage.removeItem(DEFAULT_FILTER_SHOWN)
  } catch (error) {
    console.log(error)
  }
}

export const setOurRatingsModalShown = async () => {
  try {
    const storedValue = await AsyncStorage.getItem(OUR_RATINGS_MODAL_SHOWN)
    let shownCount = 0
    if (storedValue == 'true') {
      shownCount = 2
    } else if (storedValue == 'false') {
      shownCount = 1
    } else {
      shownCount = storedValue ? Number(storedValue) + 1 : 1
    }

    return await AsyncStorage.setItem(OUR_RATINGS_MODAL_SHOWN, shownCount.toString())
  } catch (error) {
    return null
  }
}

export const checkOurRatingsModalShown = async () => {
  try {
    const storedValue = await AsyncStorage.getItem(OUR_RATINGS_MODAL_SHOWN)
    if (storedValue == 'true') {
      return false
    } else if (storedValue == 'false') {
      return false
    } else {
      if (storedValue) {
        return Number(storedValue) >= 3
      } else {
        return false
      }
    }
  } catch (error) {
    return false
  }
}

export const setKeywordRatingsModalShown = async () => {
  try {
    const storedValue = await AsyncStorage.getItem(KEYWORD_RATINGS_MODAL_SHOWN)
    const shownCount = storedValue ? Number(storedValue) + 1 : 1

    return await AsyncStorage.setItem(KEYWORD_RATINGS_MODAL_SHOWN, shownCount.toString())
  } catch (error) {
    return null
  }
}

export const checkKeywordRatingsModalShown = async () => {
  try {
    const storedValue = await AsyncStorage.getItem(KEYWORD_RATINGS_MODAL_SHOWN)
    if (storedValue) {
      return Number(storedValue) >= 3
    } else {
      return false
    }
  } catch (error) {
    return false
  }
}

export const setInCompleteYourProfileFlow = async value => {
  try {
    return await AsyncStorage.setItem(IN_COMPLETE_YOUR_PROFILE_FLOW, value)
  } catch (error) {
    return null
  }
}

export const checkInCompleteYourProfileFlow = async () => {
  try {
    return (await AsyncStorage.getItem(IN_COMPLETE_YOUR_PROFILE_FLOW)) == 'true'
  } catch (error) {
    return false
  }
}

export const setAlreadyRequestLocation = async () => {
  try {
    return await AsyncStorage.setItem(ALREADY_REQUEST_LOCATION_PERMISSION, 'true')
  } catch (error) {
    return null
  }
}

export const checkAlreadyRequestLocation = async () => {
  try {
    return (await AsyncStorage.getItem(ALREADY_REQUEST_LOCATION_PERMISSION)) == 'true'
  } catch (error) {
    return false
  }
}

export const setFirstOpen = async () => {
  try {
    return await AsyncStorage.setItem(FIRST_OPEN, 'true')
  } catch (error) {
    return null
  }
}

export const checkFirstOpen = async () => {
  try {
    return (await AsyncStorage.getItem(FIRST_OPEN)) == 'true'
  } catch (error) {
    return false
  }
}

export const setSortByGoalPromptShown = async () => {
  try {
    return await AsyncStorage.setItem(SORT_BY_GOAL_PROMPT_SHOWN, 'true')
  } catch (error) {
    return null
  }
}

export const checkSortByGoalPromptShown = async () => {
  try {
    return (await AsyncStorage.getItem(SORT_BY_GOAL_PROMPT_SHOWN)) == 'true'
  } catch (error) {
    return false
  }
}

export const setTimeStampOfLastGetProfile = async () => {
  try {
    return await AsyncStorage.setItem(
      TIMESTAMP_OF_LAST_GET_PROFILE,
      JSON.stringify(Math.round(new Date() / 1000).toString()),
    )
  } catch (error) {
    return null
  }
}

export const getTimeStampOfLastGetProfile = async () => {
  try {
    return JSON.parse(await AsyncStorage.getItem(TIMESTAMP_OF_LAST_GET_PROFILE))
  } catch (error) {
    return null
  }
}

export const setCurrentLocation = async value => {
  await AsyncStorage.setItem(CURRENT_LOCATION, JSON.stringify(value))
}

export const getCurrentLocation = async () => {
  return JSON.parse(await AsyncStorage.getItem(CURRENT_LOCATION))
}
export const setCongratulateForExperience = async value => {
  await AsyncStorage.setItem(CON_FOR_EXP, JSON.stringify(value))
}

export const getCongratulateForExperience = async () => {
  return JSON.parse(await AsyncStorage.getItem(CON_FOR_EXP))
}
