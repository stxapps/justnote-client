import React from 'react';
import { View, Linking } from 'react-native';

import { useTailwind } from '.';
import Text from './CustomText';

// Justnote closes on 31 December 2027: no new subscriptions, and every extra
//   feature is free. One place for the date and the link, used by the bar here
//   and by the subscription screen.
export const CLOSURE_DATE = '31 December 2027';
export const EXPORT_TOOL_URL = 'https://stxapps.com/tools/justnote-export';
export const POST_URL = 'https://medium.com/@stxapps/brace-to-and-justnote-close-at-the-end-of-2027-7a09d05a6b93';

export const ClosureBar = () => {
  const tailwind = useTailwind();

  return (
    <View style={tailwind('flex-shrink-0 flex-grow-0 border-b border-gray-200 bg-gray-50 px-4 py-2 blk:border-gray-700 blk:bg-gray-800 sm:px-6')}>
      <Text style={tailwind('text-sm font-normal text-gray-600 blk:text-gray-300')}>Justnote closes on {CLOSURE_DATE}. <Text onPress={() => Linking.openURL(POST_URL)} style={tailwind('text-sm font-medium text-gray-800 underline blk:text-gray-100')} accessibilityRole="link">Read why</Text> · <Text onPress={() => Linking.openURL(EXPORT_TOOL_URL)} style={tailwind('text-sm font-medium text-gray-800 underline blk:text-gray-100')} accessibilityRole="link">Move your notes out</Text></Text>
    </View>
  );
};
