import React from 'react';

import { useTailwind } from '.';

// Justnote closes on 31 December 2027: no new accounts, no new subscriptions,
//   and every extra feature is free. One place for the date and the link,
//   used by the bar here and by the landing, pricing, sign-up and
//   subscription screens.
export const CLOSURE_DATE = '31 December 2027';
export const EXPORT_TOOL_URL = 'https://stxapps.com/tools/justnote-export';
export const POST_URL = 'https://medium.com/@stxapps/brace-to-and-justnote-close-at-the-end-of-2027-7a09d05a6b93';

export const ClosureBar = () => {
  const tailwind = useTailwind();

  return (
    <div className={tailwind('flex-shrink-0 flex-grow-0 border-b border-gray-200 bg-gray-50 px-4 py-2 blk:border-gray-700 blk:bg-gray-800 sm:px-6')}>
      <p className={tailwind('text-sm text-gray-600 blk:text-gray-300')}>Justnote closes on {CLOSURE_DATE}. <a className={tailwind('rounded-xs font-medium text-gray-800 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400 blk:text-gray-100 blk:hover:text-white blk:focus:ring-gray-500')} href={POST_URL} target="_blank" rel="noreferrer">Read why</a> · <a className={tailwind('rounded-xs font-medium text-gray-800 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400 blk:text-gray-100 blk:hover:text-white blk:focus:ring-gray-500')} href={EXPORT_TOOL_URL} target="_blank" rel="noreferrer">Move your notes out</a></p>
    </div>
  );
};
