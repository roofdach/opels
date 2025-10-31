import React from 'react';

import Text from '@/components/Text';
import Card from '@/components/Card';
import Header from '@/components/Header';
import Test from '@/components/Test';
import Background from '@/components/Background';
import Image from 'next/image';


export default function Home() {
  return (
    <>
      <Header purchase/>
      <Background/>

      <div className="flex min-h-screen flex-col items-center justify-center p-24">
        <Test> 
          <Text className="text-lg font-semibold text-white">component this is a test.</Text>
        </Test>
      </div>
    </>
  );
}
