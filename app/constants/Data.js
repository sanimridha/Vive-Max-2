import {
  ManagePainIcon,
  OtherIcon,
  SmokeIcon,
  VapeOilIcon,
  EdiblesIcon,
  DrinkIcon,
  TopicalIcon,
  TinctureIcon,
  DabbableConcentratesIcon,
  IntimateProductsIcon,
  DontKnow,
  BongIcon,
  BowlIcon,
  RollingPaperIcon,
  VapeIcon,
  THC,
  CBD,
  SideEffectIcons,
  OtherSideEffectIcon,
} from '../assets/Svg'
import {
  RelaxAndRefreshIcon,
  RelieveEverydayStressIcon,
  EnergizeAndUpliftIcon,
  ImproveSleepIcon,
  EaseEverydayPainIcon,
  RecoverFromExerciseIcon,
  EnjoySocialExercisesIcon,
  FocusAndCreateIcon,
  SimulateYourAppetiteIcon,
  ReplaceOtherSubstancesIcon,
  EnhanceIntimacyIcon,
  OthersIcon,
} from '../assets/svgs/goals'

export const scoreColor = [
  '#FF5252',
  '#FF6852',
  '#F06852',
  '#DC9552',
  '#C8C252',
  '#B4D852',
  '#A0D852',
  '#8CD852',
  '#78D852',
  '#64D852',
]

export const cannabinoidsIcon = type => {
  switch (type) {
    case 'THC':
      return THC
    case 'CBD':
      return CBD
    case 'dontknow':
      return DontKnow
    default:
      return undefined
  }
}

export const cannabinoidsData = {
  THC: 'THC',
  CBD: 'CBD',
  dontknow: 'I don’t know',
  THCa: 'THCa',
  THCv: 'THCv',
  CBDa: 'CBDa',
  CBDv: 'CBDv',
  CBN: 'CBN',
  CBG: 'CBG',
  CBC: 'CBC',
  CBCv: 'CBCv',
  'Delta-8': 'Delta-8',
}

export const cannabinoidsListWithDosage = [
  'THC',
  'CBD',
  'CBN',
  'CBG',
  'CBC',
  'Delta-8',
  'CBDa',
  'CBDv',
  'THCv',
  'THCa',
  'CBCv',
]

export const goalIcon = type => {
  switch (type) {
    case 'relax':
      return RelaxAndRefreshIcon
    case 'stress':
      return RelieveEverydayStressIcon
    case 'energize':
      return EnergizeAndUpliftIcon
    case 'sleep':
      return ImproveSleepIcon
    case 'recover':
      return RecoverFromExerciseIcon
    case 'pain':
      return EaseEverydayPainIcon
    case 'social':
      return EnjoySocialExercisesIcon
    case 'focus':
      return FocusAndCreateIcon
    case 'appetite':
      return SimulateYourAppetiteIcon
    case 'replace':
      return ReplaceOtherSubstancesIcon
    case 'intimacy':
      return EnhanceIntimacyIcon
    case 'other':
      return OthersIcon
    default:
      return DabbableConcentratesIcon
  }
}

export const goalData = {
  relax: 'Relax &\nRefresh',
  stress: 'Relieve Everyday\nStress',
  energize: 'Energize &\nUplift',
  sleep: 'Improve Your Sleep',
  recover: 'Recover From Exercise',
  pain: 'Ease Everyday Pain',
  social: 'Enjoy Social Experiences',
  focus: 'Focus &\nCreate',
  appetite: 'Stimulate Your Appetite',
  replace: 'Replace Other Substances',
  intimacy: 'Enhance Intimacy',
  other: 'Other',
}

export const goalShortName = {
  relax: 'Relax',
  stress: 'Stress',
  energize: 'Energize',
  sleep: 'Sleep',
  recover: 'Recover',
  pain: 'Pain',
  social: 'Social',
  focus: 'Focus',
  appetite: 'Appetite',
  replace: 'Replace',
  intimacy: 'Intimacy',
  other: 'Other',
}

export const productIcon = type => {
  switch (type) {
    case 'flowerSmoke':
      return SmokeIcon
    case 'vapeOil':
      return VapeOilIcon
    case 'edibles':
      return EdiblesIcon
    case 'drink':
      return DrinkIcon
    case 'topical':
      return TopicalIcon
    case 'tincture':
      return TinctureIcon
    case 'intimateProducts':
      return IntimateProductsIcon
    case 'dabbableConcentrates':
      return DabbableConcentratesIcon
    case 'dontknow':
      return DontKnow
    default:
      return ManagePainIcon
  }
}

export const productTypeData = {
  flowerSmoke: {
    name: 'Flower/Smoke',
    specific: {
      flower: {
        name: 'Flower',
        servingType: 'Puff',
        servingTypePlural: 'Puffs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      preRolls: {
        name: 'Pre-Rolls',
        servingType: 'Puff',
        servingTypePlural: 'Puffs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      hash: {
        name: 'Hash',
        servingType: 'Puff',
        servingTypePlural: 'Puffs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
    },
  },
  vapeOil: {
    name: 'Vape Oil',
    specific: {
      disposableVapePens: {
        name: 'Disposable Vape Pens',
        servingType: 'Puff',
        servingTypePlural: 'Puffs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      cartridges: {
        name: 'Cartridges',
        servingType: 'Puff',
        servingTypePlural: 'Puffs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      pods: {
        name: 'Pods',
        servingType: 'Puff',
        servingTypePlural: 'Puffs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      drops: {
        name: 'Drops',
        servingType: 'Puff',
        servingTypePlural: 'Puffs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
    },
  },
  edibles: {
    name: 'Edibles',
    specific: {
      gummies: {
        name: 'Gummies',
        servingType: 'Piece',
        servingTypePlural: 'Pieces',
        mgConversion: true,
        defaultSelection: 1,
        unitOfSelection: 'fraction',
        max: 999,
        dosageValue: 'piece',
      },
      chewingGum: {
        name: 'Chewing Gum',
        servingType: 'Piece',
        servingTypePlural: 'Pieces',
        mgConversion: true,
        defaultSelection: 1,
        unitOfSelection: 'fraction',
        max: 999,
        dosageValue: 'piece',
      },
      candy: {
        name: 'Candy',
        servingType: 'Piece',
        servingTypePlural: 'Pieces',
        mgConversion: true,
        defaultSelection: 1,
        unitOfSelection: 'fraction',
        max: 999,
        dosageValue: 'piece',
      },
      chocolate: {
        name: 'Chocolate',
        servingType: 'Piece',
        servingTypePlural: 'Pieces',
        mgConversion: true,
        defaultSelection: 1,
        unitOfSelection: 'fraction',
        max: 999,
        dosageValue: 'piece',
      },
      brownieCookies: {
        name: 'Brownie & Cookies',
        servingType: 'Piece',
        servingTypePlural: 'Pieces',
        mgConversion: true,
        defaultSelection: 1,
        unitOfSelection: 'fraction',
        max: 999,
        dosageValue: 'piece',
      },
      pillsCapsules: {
        name: 'Pills & Capsules',
        servingType: 'Pill',
        servingTypePlural: 'Pills',
        mgConversion: true,
        defaultSelection: 1,
        unitOfSelection: 'whole',
        max: 999,
        dosageValue: 'piece',
      },
      mints: {
        name: 'Mints',
        servingType: 'Piece',
        servingTypePlural: 'Pieces',
        mgConversion: true,
        defaultSelection: 1,
        unitOfSelection: 'fraction',
        max: 999,
        dosageValue: 'piece',
      },
      edibleOils: {
        name: 'Edible Oils',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
      sublingual: {
        name: 'Sublingual',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'piece',
      },
      buccal: {
        name: 'Buccal',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
      cookingIngredients: {
        name: 'Cooking Ingredients',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'package',
      },
      other_edibles: {
        name: 'Other',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'package',
      },
    },
  },
  drink: {
    name: 'Drink',
    specific: {
      beverages: {
        name: 'Beverages',
        servingType: 'Bottle',
        servingTypePlural: 'Bottles',
        mgConversion: true,
        defaultSelection: 1,
        unitOfSelection: 'fraction',
        max: 999,
        dosageValue: 'package',
      },
    },
  },
  topical: {
    name: 'Topical',
    specific: {
      balmssalves: {
        name: 'Balms & Salves',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
      bodyoilsserums: {
        name: 'Body Oils & Serums',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
      creamslotions: {
        name: 'Creams & Lotions',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
      gels: {
        name: 'Gels',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
      patches: {
        name: 'Patches',
        servingType: 'Patch',
        servingTypePlural: 'Patches',
        mgConversion: true,
        defaultSelection: 1,
        unitOfSelection: 'whole',
        max: 999,
        dosageValue: 'package',
      },
      bathBombs: {
        name: 'Bath Bombs',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'package',
      },
      scrubs: {
        name: 'Scrubs',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
      lipBalm: {
        name: 'Lip Balms',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
      soaps: {
        name: 'Soaps',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
    },
  },
  tincture: {
    name: 'Tincture',
    specific: {
      droppersSprays: {
        name: 'Droppers & Sprays',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
    },
  },
  dabbableConcentrates: {
    name: 'Dabbable Concentrates',
    specific: {
      crumble: {
        name: 'Crumble',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      sauce: {
        name: 'Sauce',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      budder: {
        name: 'Budder',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      batterBadder: {
        name: 'Batter/Badder',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      diamonds: {
        name: 'Diamonds',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      sugar: {
        name: 'Sugar',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      honeycomb: {
        name: 'Honeycomb',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      liveResin: {
        name: 'LiveResin',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      distillate: {
        name: 'Distillate',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      crystalline: {
        name: 'Crystalline',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      rosin: {
        name: 'Rosin',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      wax: {
        name: 'Wax',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      shatter: {
        name: 'Shatter',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
      other_dabbableConcentrates: {
        name: 'Other',
        servingType: 'Dab',
        servingTypePlural: 'Dabs',
        defaultSelection: 3,
        unitOfSelection: 'whole',
        max: 99,
      },
    },
  },
  intimateProducts: {
    name: 'Intimate Products',
    specific: {
      suppositories: {
        name: 'Suppositories',
        servingType: 'Pill',
        servingTypePlural: 'Pills',
        mgConversion: true,
        defaultSelection: 1,
        unitOfSelection: 'whole',
        max: 999,
        dosageValue: 'piece',
      },
      lubricants: {
        name: 'Lubricants',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
      sprays: {
        name: 'Sprays',
        servingType: 'mg',
        unitOfSelection: 'whole',
        max: 99,
        dosageValue: 'dose',
      },
    },
  },
  dontknow: {
    name: 'I don’t know',
    specific: {},
  },
}

export const deviceIcon = type => {
  switch (type) {
    case 'bong':
      return BongIcon
    case 'bowlPipe':
      return BowlIcon
    case 'rollingPaper':
      return RollingPaperIcon
    case 'vape':
      return VapeIcon
    case 'other':
      return OtherIcon
  }
}

export const deviceData = {
  bong: 'Bong',
  bowlPipe: 'Bowl/Pipe',
  rollingPaper: 'Rolling Paper',
  vape: 'Vape',
  other: 'Other',
}

export const timeData = {
  earlyMorning: 'Early Morning',
  lateMorning: 'Late Morning',
  earlyAfternoon: 'Early Afternoon',
  lateAfternoon: 'Late Afternoon',
  evening: 'Evening',
  beforeBed: 'Before Bed',
}

export const lastUseCanabis = {
  today: 'Today',
  beforeToday: 'Before today',
  doNotKnow: "I don't know",
}

export const exerciseTimepoint = {
  before: 'Yes, before using cannabis',
  during: 'Yes, while using cannabis',
  after: 'Yes, after using cannabis',
  no: 'No',
}

export const hoursOfSleep = {
  lessThanFour: 'Less than 4 hours',
  five: '5 hours',
  six: '6 hours',
  seven: '7 hours',
  eight: '8 hours',
  nine: '9 hours',
  moreThanTen: 'More than 10 hours',
}

export const levelOfHydration = {
  reallyParched: 'Really parched',
  slightlyHydrated: 'Slightly dehydrated',
  somewhatHydrated: 'Somewhat hydrated',
  fullyHydrated: 'Fully hydrated',
}

export const hungryLevel = {
  empty: 'Empty',
  partiallyFull: 'Partially Full',
  full: 'Full',
}

export const sideEffectIcon = type => {
  return SideEffectIcons[type] || OtherSideEffectIcon
}

export const sideEffectData = {
  no: 'No',
  dryMouth: 'Dry Mouth',
  redEye: 'Red-Eye',
  disorientation: 'Disorientation',
  dizziness: 'Dizziness',
  slowReactionTime: 'Slow Reaction Time',
  impairedMovement: 'Impaired Movement',
  memoryIssues: 'Memory Issues',
  drowsiness: 'Drowsiness',
  paranoia: 'Paranoia',
  munchies: 'Munchies',
  skinIrritation: 'Skin Irritation',
}

export const exerciseType = {
  walking: 'Walking',
  running: 'Running',
  cycling: 'Cycling / Spin',
  swimming: 'Swimming',
  otherCardio: 'Other Cardio',
  strengthTraining: 'Strength Training',
  highIntensityTraining: 'High Intensity Training',
  yoga: 'Yoga',
  other: 'Other',
}

export const qualityOfDiet = {
  poor: 'Poor',
  fair: 'Fair',
  good: 'Good',
  great: 'Great',
}

export const replaceData = {
  alcohol: 'Alcohol',
  overTheCounterPainkillers: 'Over The Counter Pain killers',
  anxiolyticsBenzodiazepines: 'Anxiolytics / Benzodiazepines',
  stimulants: 'Stimulants',
  sleepAids: 'Sleep Aids',
  antidepressants: 'Antidepressants',
  narcoticsOpioids: 'Narcotics / Opioids',
  caffeine: 'Caffeine',
  notToAnswer: 'I prefer not to answer',
  nicotine: 'Nicotine',
  other: 'Other',
}

export const consumeFood = {
  nothing: "No, I didn't",
  greenTea: 'Green Tea',
  blackTea: 'Black Tea',
  mango: 'Mango',
  darkChocolate: 'Dark Chocolate(72% or more cacao)',
  sage: 'Sage',
  thyme: 'Thyme',
  broccoli: 'Broccoli',
  nuts: 'Nuts',
  eggs: 'Eggs',
  fish: 'Fish',
  avocado: 'Avocado',
  multivitamin: 'Multivitamin',
}

export const settingOfUsingCannabis = {
  insideAtHome: 'Inside at home',
  outsideAtHome: 'Outside at home',
  atWork: 'At work',
  atSchool: 'At school',
  restaurant: 'A restaurant/bar/club',
  concert: 'A concert or music venue',
  inNature: 'In nature',
  combinationOfManyOfThese: 'A combination of many of these',
  somewhereElse: 'Somewhere else',
}

export const partnerOfUsingCannabis = {
  alone: 'Alone',
  significant: 'With my spouse,\n partner,\n significant other',
  family: 'With family',
  kids: 'With kids',
  friends: 'With friends',
  coWorkers: 'With co-workers',
  strangers: 'With strangers',
}

export const randOfJoin = {
  bronze: {
    name: 'Bronze',
    report_range: [0, 4],
  },
  silver: {
    name: 'Silver',
    report_range: [5, 19],
  },
  gold: {
    name: 'Gold',
    report_range: [20, 49],
  },
  platinum: {
    name: 'Platinum',
    report_range: [50, 99],
  },
  diamond: {
    name: 'Diamond',
    report_range: [100, 1.7976931348623157e308],
  },
}

export const gender = {
  male: 'Male',
  female: 'Female',
  agender: 'Agender',
  nonBinary: 'Non-binary',
  other: 'Other',
  preferNotToSay: 'Prefer not to say',
}

export const ethnicity = {
  whiteNonHispanic: 'White Non Hispanic',
  hispanicLatino: 'Hispanic/Latino',
  americanIndian: 'American Indian',
  asian: 'Asian',
  blackOrAfricanAmerican: 'Black or African American',
  nativeHawaiianOrPacificIslander: 'Native Hawaiian or Pacific Islander',
  preferNotToSay: 'Prefer not to say',
}

export const educationLevel = {
  someHighSchool: 'Some High School',
  highSchoolDiploma: 'High School Diploma',
  someCollege: 'Some College',
  collegeDegree: 'College Degree',
  master: 'Masters/PHD',
  preferNotToSay: 'Prefer not to say',
}

export const marital = {
  neverMarried: 'Single(Never Married)',
  marriedOrCohabitation: 'Married, or in a domestic partnership',
  widowed: 'Widowed',
  divorced: 'Divorced',
  separated: 'Separated',
  preferNotToSay: 'Prefer not to say',
}

export const employment = {
  partTime: 'Employed, part time',
  fullTime: 'Employed, full time',
  selfEmployed: 'Self-Employed',
  lookingForWork: 'Not employed, looking for work',
  notLookingForWork: 'Not employed, not looking for work',
  retired: 'Retired',
  disabled: 'Disabled, not able to work',
  preferNotToSay: 'Prefer not to say',
}

export const useCannabisFrequency = {
  fewTimesPerYear: 'A few times per year',
  monthly: 'Monthly',
  fewTimesPerMonth: 'A few times per month',
  weekly: 'Weekly',
  fewTimesPerWeek: 'A few times per week',
  daily: 'Daily',
  multipleTimesPerDay: 'Multiple Times Per Day',
}

export const detailCopyForImpactItem = title => {
  switch (title) {
    case 'Device used':
      return 'How does the device you use to smoke flower impact your experience?'
    case 'Time of day':
      return 'How does the time of day impact your experience?'
    case 'Time between sessions':
      return 'How does the time you wait between sessions impact your experience?'
    case 'Exercise or not':
      return 'How does exercise impact your experience?'
    case 'Sleep night before':
      return 'How does the amount you sleep the night before impact your experience?'
    case 'Hydration level':
      return 'How does your hydration level impact your experience?'
    case 'Stomach status':
      return 'How does the fullness or emptiness of your stomach impact your experience?'
    case 'Exercise type':
      return 'How does the type of exercise you do impact your experience?'
    case 'Quality of diet':
      return 'How does the quality of your diet impact your experience?'
    case 'Companion foods':
      return 'How does your consumption of these other various items impact your experience?'
    case 'Where you are':
      return 'How does your setting impact your experience?'
    case 'Whom you are with':
      return 'How does whom you are with impact your experience?'
    default:
      return undefined
  }
}

export const CommonInfoData = key => {
  switch (key) {
    case 'Product Finder':
      return 'post/465'
    case 'Learn':
      return 'post/335'
    case 'Jointly Magazine':
      return 'cannabis-cbd-wellness-center'
    case 'FAQ':
      return 'faq'
    case 'Results Tracker':
      return 'post/1692'
    case 'Personal Insights':
      return 'post/438'

    // why are we asking
    case 'Goals':
      return 'post/335'
    case 'ProductSearch':
      return 'post/465'
    case 'Product':
      return 'post/440'
    case 'GoalResult':
      return 'post/467'
    case 'TimeOfDay':
    case 'Time of day':
      return 'post/447'
    case 'PrevUse':
    case 'Time between sessions':
      return 'post/442'
    case 'ExerciseOrNot':
    case 'Exercise or not':
      return 'post/449'
    case 'Sleep':
    case 'Sleep night before':
      return 'post/451'
    case 'Hydration':
    case 'Hydration level':
      return 'post/453'
    case 'Hunger':
    case 'Stomach status':
      return 'post/455'
    case 'SideEffects':
      return 'post/471'
    case 'ExerciseType':
    case 'Exercise type':
      return 'post/449'
    case 'QualityOfDiet':
    case 'Quality of diet':
      return 'post/457'
    case 'CompanionFoods':
    case 'Companion foods':
      return 'post/459'
    case 'WhereYouAre':
    case 'Where you are':
      return 'post/461'
    case 'WhomYouAreWith':
    case 'Whom you are with':
      return 'post/463'
    case 'ContinueReportAfterRatings':
      return 'method'
    case 'Jointly_Magazine':
      return 'magazine'
    default:
      return ''
  }
}

export const CommonInfoContent = key => {
  switch (key) {
    case 'Goals':
      return 'The information provided on the Jointly App is for educational and informational purposes only and is not intended to be a substitute for informed medical advice or care. The products referenced on the Jointly App are not intended to diagnose, treat, cure or prevent any disease.  Any statements made about referenced products have not been evaluated by the FDA.\n\nConsult your physician before use if you have any known or suspected medical conditions or are taking any medication. Cannabis use while pregnant or breastfeeding may be harmful. The goal of “reducing anxiety” refers to relief for occasional anxiety, not for diagnosed anxiety disorders. The goal of “managing pain” refers to relief from everyday aches and pains.'
    default:
      return ''
  }
}

export const WhyAreWeAskData = key => {
  switch (key) {
    case 'Goals':
      return 'Cannabis products are often grown and formulated with these goals in mind.\n\nBut a product that improves your sleep quality may not be effective for daytime pain relief. And, a product that helps you relax may not help you enjoy social experiences.\n\nBy recording your goal and then evaluating the product you used, you will discover the products, ingestion methods, and doses that best for your unique goals.\n\nYour experiences will also help others in the community discover products most likely to be effective for their goals.'
    case 'Type':
      return 'The type of product impacts your experience. Each type is absorbed differently by your body.\n\nBy recording the type of product, you will learn which types are more effective at helping you achieve your goals.\n\nYou might find, for example, that smoking flower isn’t providing pain relief, but that a tincture or edible may do a better job.'
    case 'ProductSearch':
      return 'There is a tidal wave of new cannabis products coming to market. It’s a new era of choice for the cannabis consumer. Many of these products are making bold claims about how they can make you feel. Which of these claims are true?\n\nBy recording the product you used, you can rate its effectiveness at helping you achieve your goals.\n\nAnd, because of your ratings, our community will learn which products are best helping people achieve their goals.\n\nIf the product you used isn’t listed, let us know and we’ll add it within 24 hours(if it’s legal in your area).'
    case 'Product':
      return 'The amount of cannabis you ingest significantly impacts how well it helps you achieve your goals.\n\nA smaller dose may be more effective than a larger dose.\n\nFor example, a small dose taken for anxiety may reduce that anxiety, but a larger dose of the same product may increase it.\n\nStart small. And, by recording your dose for each session, you will learn the minimum effective dose for you to achieve your goals.'
    case 'Device':
      return 'Does the device you use to smoke flower impact the quality of your experience? Does it impact the incidence of side effects?\n\nBy making note of the device type, you’ll find out.'
    case 'Device used':
      return 'If you’re a person who smokes flower: Does the device you use to smoke flower impact the quality of your experience? Does it impact the incidence of side effects?\n\nBy making note of the device type when you submit reports, you’ll find out.'
    case 'GoalResult':
      return 'These ratings are for you. And these ratings are also for everyone else who will use them to identify products in pursuit of their own goals.\n\nOur advice? Sit back, relax, take a few breaths, and be as truthful with yourself as you can be.\n\nBe on the lookout for cognitive biases that may cause you to record an inaccurate rating. For example, you could rate a product incorrectly if you were influenced by an effective marketing campaign, attractive packaging, the words of a friend, a celebrity endorsement, or even your own personal expectations for its quality. Try not to let those things influence you.'
    case 'Time of day':
      return 'Your body chemistry and hormone levels fluctuate throughout the day. As a result, cannabis can have different effects at different times.\n\nBy recording the time of day as you submit reports, you’ll learn how it impacts your experience. Using that information, you can dial in your usage to maximize the benefits.\n\nYou might find, for example, that the product that energizes you in the morning will be different from the product that helps you relax after a hard day of work.'
    case 'TimeOfDay':
      return 'Your body chemistry and hormone levels fluctuate throughout the day. As a result, cannabis can have different effects at different times.\n\nBy recording the time of day, you’ll learn how it impacts your experience. Using that information, you can dial in your usage to maximize the benefits.\n\nYou might find, for example, that the product that energizes you in the morning will be different from the product that helps you relax after a hard day of work.'
    case 'PrevUse':
    case 'Time between sessions':
      return 'Daily cannabis users will attest to the buildup of a tolerance from frequent use - both to its intended benefits and to its side effects.\n\nBy recording how long it’s been since you last used cannabis, you’ll be able to learn how your frequency of use is impacting your experience.\n\nArmed with that information, you can modify your behavior to maximize the benefits.'
    case 'Exercise or not':
      return 'Exercise has many health benefits.\n\nBut can exercise also improve the quality of your cannabis experience? Or, can cannabis improve the quality of your exercise?\n\nBy making note of whether you exercised as you submit reports, you will learn how exercise impacts your likelihood of achieving your goals through cannabis.'
    case 'ExerciseOrNot':
      return 'Exercise has many health benefits.\n\nBut can exercise also improve the quality of your cannabis experience? Or, can cannabis improve the quality of your exercise?\n\nBy making note of whether you exercised on the day of this session, you will learn how exercise impacts your likelihood of achieving your goals through cannabis.'
    case 'Sleep night before':
      return 'Does the amount of sleep you get impact the quality of your cannabis experience?\n\nWe’ll give you a hint: Everything works better when you get the right amount of sleep.\n\nBy recording the amount of sleep you got the night before as you submit reports, you’ll learn about how it impacts the quality of your experience.'
    case 'Sleep':
      return 'Does the amount of sleep you get impact the quality of your cannabis experience?\n\nWe’ll give you a hint: Everything works better when you get the right amount of sleep.\n\nBy recording your amount of sleep prior to this session, you’ll learn about how it impacts the quality of your experience.'
    case 'Hydration level':
      return 'Most humans today exist in a constant state of dehydration. Why do we do that to ourselves?\n\nDoes your level of hydration impact the effectiveness of your cannabis experience?\n\nDoes it impact the likelihood of experiencing side effects?\n\nBy recording your level of hydration as you submit reports, you will get the answers.'
    case 'Hydration':
      return 'Most humans today exist in a constant state of dehydration. Why do we do that to ourselves?\n\nDoes your level of hydration impact the effectiveness of your cannabis experience?\n\nDoes it impact the likelihood of experiencing side effects?\n\nBy recording your level of hydration when you use cannabis, you will get the answers.'
    case 'Hunger':
    case 'Stomach status':
      return 'Some medications suggest taking them on a full stomach. Others suggest taking them on an empty stomach.\n\nWhat about cannabis?\n\nThe amount of food in your stomach can affect the absorption, intensity, and the duration of the effects of cannabis. And the effects vary from person to person.\n\nHow does it affect you?\n\nBy recording how full your stomach was when you used your cannabis, you will learn. Then, you can use that information to dial in your cannabis experience for the best results.'
    case 'SideEffects':
      return 'Does your product choice or ingestion method cause any unwanted side effects?\n\nDo the choices you make impact the incidence of those side effects?\n\nBy recording your side effects, you will learn how the incidence of side effects is correlated with the other factors you’ve reported.\n\nUsing this information, you can intelligently modify your behavior to achieve your cannabis goals while minimizing side effects.'
    case 'ExerciseType':
      return 'We asked you earlier if you exercised. Exercise might impact the quality of your cannabis experience.\n\nBut does the type of exercise impact the quality of your cannabis experience? Or does cannabis impact the quality of certain types of exercise?\n\nWe honestly don’t know. Some users swear that it does. Yoga is one that appears to be growing in popularity.\n\nBy recording the type of exercise, you’ll find out for yourself.'
    case 'Exercise type':
      return 'Exercise might impact the quality of your cannabis experience.\n\nBut does the type of exercise impact the quality of your cannabis experience? Or does cannabis impact the quality of certain types of exercise?\n\nWe honestly don’t know.Some users swear that it does.Yoga is one that appears to be growing in popularity.\n\nBy recording the type of exercise you did as you submit reports, you’ll find out for yourself.'
    case 'QualityOfDiet':
      return 'The quality of your diet affects how you feel. A poor diet can cause health problems. And a poor diet might also impact the quality of your cannabis experience.\n\nBy recording the quality of your diet here, you will learn how it correlates with the quality of your cannabis experience.\n\nMaybe you’ll learn that a good, balanced diet leads to an excellent cannabis experience. Wouldn’t that be a nice added bit of motivation to eat well?'
    case 'Quality of diet':
      return 'The quality of your diet affects how you feel. A poor diet can cause health problems. And a poor diet might also impact the quality of your cannabis experience.\n\nBy recording the quality of your diet as you submit reports, you will learn how it correlates with the quality of your cannabis experience.\n\nMaybe you’ll learn that a good, balanced diet leads to an excellent cannabis experience. Wouldn’t that be a nice added bit of motivation to eat well?'
    case 'CompanionFoods':
      return 'Eating certain foods prior to using cannabis has long been thought to impact the quality of the experience.\n\nFor example, the idea of eating a mango to increase the intensity goes back decades. Only recently have we learned that the myrcene found in mangos interacts with the THC found in cannabis, amplifying its effects.\n\nWhich of the other urban legends are true?\n\nBy recording your answers here, maybe we’ll find out.'
    case 'Companion foods':
      return 'Eating certain foods prior to using cannabis has long been thought to impact the quality of the experience.\n\nFor example, the idea of eating a mango to increase the intensity goes back decades. Only recently have we learned that the myrcene found in mangos interacts with the THC found in cannabis, amplifying its effects.\n\nWhich of the other urban legends are true?\n\nBy recording your answers as you submit reports, maybe we’ll find out.'
    case 'WhereYouAre':
      return 'Your environment plays a crucial role in the quality of your cannabis experience.\n\nBy recording the setting in which you used cannabis, you can learn what works best.\n\nYou might also learn that certain settings result in fewer side effects.\n\nArmed with that information, you can modify your behavior for the best results.'
    case 'Where you are':
      return 'Your environment plays a crucial role in the quality of your cannabis experience.\n\nBy recording the setting in which you used cannabis as you submit reports, you can learn what works best.\n\nYou might also learn that certain settings result in fewer side effects.\n\nArmed with that information, you can modify your behavior for the best results.'
    case 'WhomYouAreWith':
      return 'The company you keep plays a crucial role in the effectiveness of your cannabis.\n\nHow does it affect you? Are you able to enjoy your experience among strangers? Do you experience more anxiety when you are alone? Or when you are with co - workers?\n\nBy recording whom you were with when you experienced your cannabis, you can learn what works best for you and what results in fewer side effects.'
    case 'Whom you are with':
      return 'The company you keep plays a crucial role in the effectiveness of your cannabis.\n\nHow does it affect you? Are you able to enjoy your experience among strangers? Do you experience more anxiety when you are alone? Or when you are with co - workers?\n\nBy recording whom you were with as you submit reports, you can learn what works best for you and what results in fewer side effects.'
    case 'ContinueReportAfterRatings':
      return "A complete report tracks the 15 Factors that can impact your cannabis experience. Over time, you'll gain insights on how those factors contribute to your experiences, allowing you to optimize and improve your results."
    case 'StopReportAfterRatings':
      return "Sometimes you don't have time to fill out a complete report. And that's ok.\n\nBy submitting your rating, you'll still be able to keep track of the products, doses, and cannabinoid profiles that work best for you."
    case 'Jointly Matches':
      return 'The Matches algorithm recommends products based on your goals, preferences, location, and authentic unbiased reviews from hundreds of thousands of people.  No brand or manufacturer can pay for or influence their placement.'
    default:
      return ''
  }
}

export const allStateAbbreviations = [
  'ALL',
  'AK',
  'AL',
  'AR',
  'AS',
  'AZ',
  'CA',
  'CO',
  'CT',
  'DC',
  'DE',
  'FL',
  'GA',
  'GU',
  'HI',
  'IA',
  'ID',
  'IL',
  'IN',
  'KS',
  'KY',
  'LA',
  'MA',
  'MD',
  'ME',
  'MI',
  'MN',
  'MO',
  'MP',
  'MS',
  'MT',
  'NC',
  'ND',
  'NE',
  'NH',
  'NJ',
  'NM',
  'NV',
  'NY',
  'OH',
  'OK',
  'OR',
  'PA',
  'PR',
  'RI',
  'SC',
  'SD',
  'TN',
  'TX',
  'UM',
  'UT',
  'VA',
  'VI',
  'VT',
  'WA',
  'WI',
  'WV',
  'WY',
]

export const states = [
  {
    name: 'All',
    abbreviation: 'ALL',
  },
  {
    name: 'Alabama',
    abbreviation: 'AL',
  },
  {
    name: 'Alaska',
    abbreviation: 'AK',
  },
  {
    name: 'American Samoa',
    abbreviation: 'AS',
  },
  {
    name: 'Arizona',
    abbreviation: 'AZ',
  },
  {
    name: 'Arkansas',
    abbreviation: 'AR',
  },
  {
    name: 'California',
    abbreviation: 'CA',
  },
  {
    name: 'Colorado',
    abbreviation: 'CO',
  },
  {
    name: 'Connecticut',
    abbreviation: 'CT',
  },
  {
    name: 'Delaware',
    abbreviation: 'DE',
  },
  {
    name: 'District Of Columbia',
    abbreviation: 'DC',
  },
  {
    name: 'Florida',
    abbreviation: 'FL',
  },
  {
    name: 'Georgia',
    abbreviation: 'GA',
  },
  {
    name: 'Guam',
    abbreviation: 'GU',
  },
  {
    name: 'Hawaii',
    abbreviation: 'HI',
  },
  {
    name: 'Idaho',
    abbreviation: 'ID',
  },
  {
    name: 'Illinois',
    abbreviation: 'IL',
  },
  {
    name: 'Indiana',
    abbreviation: 'IN',
  },
  {
    name: 'Iowa',
    abbreviation: 'IA',
  },
  {
    name: 'Kansas',
    abbreviation: 'KS',
  },
  {
    name: 'Kentucky',
    abbreviation: 'KY',
  },
  {
    name: 'Louisiana',
    abbreviation: 'LA',
  },
  {
    name: 'Maine',
    abbreviation: 'ME',
  },
  {
    name: 'Maryland',
    abbreviation: 'MD',
  },
  {
    name: 'Massachusetts',
    abbreviation: 'MA',
  },
  {
    name: 'Michigan',
    abbreviation: 'MI',
  },
  {
    name: 'Minnesota',
    abbreviation: 'MN',
  },
  {
    name: 'Mississippi',
    abbreviation: 'MS',
  },
  {
    name: 'Missouri',
    abbreviation: 'MO',
  },
  {
    name: 'Montana',
    abbreviation: 'MT',
  },
  {
    name: 'Nebraska',
    abbreviation: 'NE',
  },
  {
    name: 'Nevada',
    abbreviation: 'NV',
  },
  {
    name: 'New Hampshire',
    abbreviation: 'NH',
  },
  {
    name: 'New Jersey',
    abbreviation: 'NJ',
  },
  {
    name: 'New Mexico',
    abbreviation: 'NM',
  },
  {
    name: 'New York',
    abbreviation: 'NY',
  },
  {
    name: 'North Carolina',
    abbreviation: 'NC',
  },
  {
    name: 'North Dakota',
    abbreviation: 'ND',
  },
  {
    name: 'Northern Mariana Islands',
    abbreviation: 'MP',
  },
  {
    name: 'Ohio',
    abbreviation: 'OH',
  },
  {
    name: 'Oklahoma',
    abbreviation: 'OK',
  },
  {
    name: 'Oregon',
    abbreviation: 'OR',
  },
  {
    name: 'Pennsylvania',
    abbreviation: 'PA',
  },
  {
    name: 'Puerto Rico',
    abbreviation: 'PR',
  },
  {
    name: 'Rhode Island',
    abbreviation: 'RI',
  },
  {
    name: 'South Carolina',
    abbreviation: 'SC',
  },
  {
    name: 'South Dakota',
    abbreviation: 'SD',
  },
  {
    name: 'Tennessee',
    abbreviation: 'TN',
  },
  {
    name: 'Texas',
    abbreviation: 'TX',
  },
  {
    name: 'Utah',
    abbreviation: 'UT',
  },
  {
    name: 'Vermont',
    abbreviation: 'VT',
  },
  {
    name: 'Virgin Islands',
    abbreviation: 'VI',
  },
  {
    name: 'Virginia',
    abbreviation: 'VA',
  },
  {
    name: 'Washington',
    abbreviation: 'WA',
  },
  {
    name: 'West Virginia',
    abbreviation: 'WV',
  },
  {
    name: 'Wisconsin',
    abbreviation: 'WI',
  },
  {
    name: 'Wyoming',
    abbreviation: 'WY',
  },
]

export const appstoreLink = 'https://itunes.apple.com/app/id1504406244'

export const googleStoreLink = 'https://play.google.com/store/apps/details?id=com.jointly'

export const limit = 20

export const regEmail =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

export const expiredTime = 60 * 60 * 23

export const chartIntervals = ['Last 7 days', 'Last 30 days', 'Last 90 days', 'All Time']

export const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

export const months = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
]

export const redirectURLs = {
  'post/449': 'magazine/article/cannabis-cbd-and-exercise',
  'post/461': 'magazine/article/cannabis-cbd-and-the-setting-in-which-you-enjoy-it',
  'post/463': 'magazine/article/cannabis-cbd-and-whom-you-are-with',
  'post/465': 'magazine/article/best-cannabis-wellness-products',
  'post/447': 'magazine/article/cannabis-cbd-and-the-time-of-day',
  'post/442': 'magazine/article/cannabis-cbd-and-the-time-you-wait-between-doses',
  'post/451': 'magazine/article/cannabis-cbd-and-the-sleep-you-got-last-night',
  'post/453': 'magazine/article/cannabis-cbd-and-hydration',
  'post/459': 'magazine/article/cannabis-cbd-and-companion-foods',
  'post/455': 'magazine/article/should-you-consume-cannabis-or-cbd-on-an-empty-or-full-stomach',
  'post/457': 'magazine/article/cannabis-cbd-and-the-quality-of-your-diet',
  'post/335': 'magazine/article/achieving-your-wellness-goals-with-cannabis-and-cbd',
  'post/440': 'magazine/article/cannabis-cbd-and-the-optimal-dose',
  'post/467':
    'magazine/article/cognitive-biases-how-they-can-ruin-your-jointly-experience-and-what-you-can-do-about-it',
  'post/471':
    'magazine/article/cannabis-and-side-effects-what-causes-them-and-what-can-you-do-to-avoid-them',
  'post/1692': 'magazine/article/monitoring-your-progress-toward-your-cannabis-and-cbd-goals',
  'post/438': 'magazine/article/optimizing-your-cannabis-experience',
  'cannabis-cbd-wellness-center': 'magazine',
  faq: 'about/faq',
}
