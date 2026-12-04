'use client';
import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';

import { useTailwind } from '.';
import TopBar from './TopBar';
import Footer from './Footer';
import Link from './CustomLink';
import { CLOSURE_DATE, EXPORT_TOOL_URL, POST_URL } from './ClosureNotice';

const SignUpPopup = dynamic(() => import('./SignUpPopup'), { ssr: false });
const SignInPopup = dynamic(() => import('./SignInPopup'), { ssr: false });

const Pricing = () => {

  const tailwind = useTailwind();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <React.Fragment>
      <div className={tailwind('bg-white pt-6')}>
        <TopBar />
        <div className={tailwind('mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8')}>
          <div className={tailwind('')}>
            <h1 className={tailwind('mt-2 text-center text-3xl font-extrabold leading-8 tracking-tight text-gray-900 sm:text-4xl')}>Pricing</h1>
            <p className={tailwind('mt-5 text-center text-base text-gray-500')}>Every extra feature is now free for everyone</p>
          </div>
          <div className={tailwind('pt-12')}>
            <p className={tailwind('leading-7 text-gray-500')}>Justnote closes on {CLOSURE_DATE}. We no longer sell subscriptions or create new accounts. If you already use Justnote, it keeps working until then, and every extra feature is free: tags, lock lists & notes, more font sizes, dark appearance, custom date format, section by month, and pin to the top. <a className={tailwind('rounded-xs font-medium text-gray-700 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400')} href={POST_URL} target="_blank" rel="noreferrer">Read why we’re closing</a>.</p>
            <p className={tailwind('pt-6 leading-7 text-gray-500')}>If you have a subscription, it won&apos;t renew. You keep it until the end of the period you paid for, and every period ends before Justnote closes.</p>
            <p className={tailwind('pt-6 leading-7 text-gray-500')}>To move your notes to another app, export them in Settings → Data → Export All Data, then convert the file with the <a className={tailwind('rounded-xs font-medium text-gray-700 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-gray-400')} href={EXPORT_TOOL_URL} target="_blank" rel="noreferrer">Justnote export converter</a>.</p>
          </div>
          <div className={tailwind('pt-12 text-right text-gray-500')}>
            <Link className={tailwind('group mt-2 inline-block rounded-xs hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-1')} href="/">
              <span className={tailwind('pl-0.5')}>Go home</span>
              <svg className={tailwind('mb-1 ml-1 inline-block w-5')} viewBox="0 0 20 20" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.7071 2.29289C10.3166 1.90237 9.68342 1.90237 9.29289 2.29289L2.29289 9.29289C1.90237 9.68342 1.90237 10.3166 2.29289 10.7071C2.68342 11.0976 3.31658 11.0976 3.70711 10.7071L4 10.4142V17C4 17.5523 4.44772 18 5 18H7C7.55228 18 8 17.5523 8 17V15C8 14.4477 8.44772 14 9 14H11C11.5523 14 12 14.4477 12 15V17C12 17.5523 12.4477 18 13 18H15C15.5523 18 16 17.5523 16 17V10.4142L16.2929 10.7071C16.6834 11.0976 17.3166 11.0976 17.7071 10.7071C18.0976 10.3166 18.0976 9.68342 17.7071 9.29289L10.7071 2.29289Z" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
      <SignUpPopup />
      <SignInPopup />
    </React.Fragment>
  );
};

export default React.memo(Pricing);
