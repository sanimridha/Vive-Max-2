# Jointly React Native Style Guide

This style guide is mostly based on the standards that are currently prevalent in JavaScript.

## Basic Rules

- Do not overwrite more than 100 letters per line.
- Always use JSX syntax.
- Always use signle quote for JSX attributes and strings.
- No semicolons

## Alignment

Align closing tag in the same line of starting tag.

```javascript
// Bad
<Button title='Click'
        color='red' />

// Good
<Button
  title='Click'
  color='red'
/>

// Good if component has only 1 prop
<Button title='Click' />

// Good
<View
  key={id}
  style={styles.button}
>
  <Button />
</View>
```

## Spacing

- Always include a single space in self-closing tag.

```javascript
// Bad
<Component/>
<Component   />
<Component
  />

// Good
<Component />
```

- Do not pad JSX curly braces with spaces.

```javascript
// Bad
<Component pro={ singleprop } />

// Good
<Component pro={singleprop} />
```

- Break line before return.

```javascript
// Bad
const getValue = addValue => {
  const value = currentValue + addValue
  return value
}

// Good
const getValue = addValue => {
  const value = currentValue + addValue

  return value
}

// Good when no const or function calls before return
const getDate = date => {
  return new Date(date)
}
```

## Props

- Avoid using an array index as `key` prop, prefer a uniq ID.

```javascript
// Bad
{
  values.map((value, index) => (
    <View key={index}>
      <Text>{value.name}</Text>
    </View>
  ))
}

// Good
{
  values.map(value => (
    <View key={value.id}>
      <Text>{value.name}</Text>
    </View>
  ))
}
```

- Avoid putting multi-props in one line.

```javascript
// Bad
<Button title='Click' color='red' backgroundColor='white' onPress={() => pressButton()} />

// Good
<Button
  title='Click'
  color='red'
  backgroundColor='white'
  onPress={() => pressButton()}
/>
```

## Parentheses

Wrap JSX tags in parentheses when they span more than one line.

```javascript
// Bad
return <View key={id} style={{ flex: 1 }}>
         <View />
       </View>


// Good
return (
  <View key={id} style={{ flex: 1 }}>
    <View />
  </View>
)

// Good, when signle line
return <Text>Single line</Text>
```

## Tags

- Always self-close tags that have no children.

```javascript
// Bad
<Component pro='signleprop'></Component>

// Good
<Component pro='signleprop' />
```

- If a component has multi-line properties, close its tag on a new line.

```javascript
// Bad
<Component
  proa='propertyone'
  prob='propertytwo' />

// Good
<Component
  proa='propertyone'
  prob='propertytwo'
/>
```

## Ordering

- Ordering `import` section:

1. Import `react` and `react-native`
2. Import installed libraries.
3. Import developer-defined components.

```javascript
// 1
import React, { useState, useEffect } from 'react'
import { View } from 'react-native'
// 2
import { createStackNavigator } from '@react-navigation/native-stack'
import { AsyncStorage } from '@react-native-community/async-storage'
// 3
import { CustomView } from '../Components/View'
```

- Ordering for a functional component:

1. `useState`
2. `useEffect`
3. Custom Methods
4. Custom Methods for render
5. `return`

```javascript
const Component = props => {
  // 1
  const { navigation, route } = props
  const { paramOne } = route.params

  //2
  const [stateOne, setStateOne] = useState('')
  const [stateTwo, setStateTwo] = useState(0)

  // 3
  useEffect(() => {
    setStateOne(paramOne)
  }, [])

  useEffect(() => {
    setStateTwo(1)
  }, [navigation])

  // 4
  const updateProperty = () => {}

  const renderHeader = () => {}

  // 5
  return <View />
}
```
