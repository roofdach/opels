"use client";
import React from 'react';
import Image from 'next/image';

import Header from '@/components/Header';
import Background from '@/components/Background';
import Products from '@/components/Products';
import background1 from '@/source/background1.svg';
import background2 from '@/source/background2.svg';

const fortniteUltimateImage = "https://echocheatscc.mysellauth.com/storage/images/670716.webp";
const fortnite25300SkinsImage = "https://echocheatscc.mysellauth.com/storage/images/672971.webp";
const fortniteKorAccountImage = "https://echocheatscc.mysellauth.com/storage/images/672984.webp";
const fortnitePoloProdigyAccountImage = "https://echocheatscc.mysellauth.com/storage/images/672997.webp";
const fortniteLaraCroftAccountImage = "https://echocheatscc.mysellauth.com/storage/images/673008.webp";
const fortniteSweatyAccountImage = "https://echocheatscc.mysellauth.com/storage/images/673015.webp";
const fortniteChaniAccountImage = "https://echocheatscc.mysellauth.com/storage/images/673080.webp";
const fortniteAxeOfChampions10AccountImage = "https://echocheatscc.mysellauth.com/storage/images/673109.webp";
const fortniteIceBreakerAccountImage = "https://echocheatscc.mysellauth.com/storage/images/673111.webp";

const productsData = [
  {
    id: 1,
    name: "Fortnite Ultimate",
    category: "fortnite",
    image: fortniteUltimateImage,
    price: "6.99",
    currency: "USD",
    description: "Premium Fortnite utility client resold by Echo. Windows 10 & 11 25h2 and above supported. Works with TPM & Secure Boot enabled. Tournament & Ranked ready.",
    features: [
      "Windows 10 & 11 25h2 and above Supported",
      "Works With TPM & Secure Boot Enabled",
      "Processors Supported: Intel & AMD",
      "Tournament & Ranked Ready",
      "Advanced Aim features (Silent Aim, Mouse Aim, Memory Aim)",
      "Visual ESP (Box, Skeleton, Distance, Name, Rank, etc.)",
      "Radar system",
      "World ESP (Vehicles, Chests, Ammo Boxes, Floor Loot)",
      "Stream Proof",
      "Controller Support",
    ],
    sellauthUrl: "https://echocheatscc.mysellauth.com/product/fortnite-ultimate",
    isBestValue: false,
    isUnavailable: false,
    paymentMethods: "Crypto: LTC, BTC",
  },
  {
    id: 2,
    name: "(FA) 25 - 300 Skins",
    category: "fortnite-accounts",
    image: fortnite25300SkinsImage,
    price: "2.49",
    currency: "USD",
    description: "Fortnite account with 25-300 skins. Premium account resold by Echo.",
    features: [
      "25-300 Skins included",
      "Instant delivery",
      "Account recovery information",
      "Discord support access",
    ],
    sellauthUrl: "https://echocheatscc.mysellauth.com/product/fa-25-300-skins",
    isBestValue: false,
    isUnavailable: false,
    paymentMethods: "Crypto: LTC, BTC",
  },
  {
    id: 3,
    name: "(FA) Kor Account",
    category: "fortnite-accounts",
    image: fortniteKorAccountImage, 
    price: "4.99",
    currency: "USD",
    description: "Fortnite Kor account resold by Echo.",
    features: [
      "Kor account",
      "Instant delivery",
      "Account recovery information",
      "Discord support access",
    ],
    sellauthUrl: "https://echocheatscc.mysellauth.com/product/fa-kor-account",
    isBestValue: false,
    isUnavailable: false,
    paymentMethods: "Crypto: LTC, BTC",
  },
  {
    id: 4,
    name: "(FA) Polo Prodigy Account",
    category: "fortnite-accounts",
    image: fortnitePoloProdigyAccountImage, 
    price: "29.99",
    currency: "USD",
    description: "Fortnite Polo Prodigy account resold by Echo.",
    features: [
      "Polo Prodigy account",
      "Instant delivery",
      "Account recovery information",
      "Discord support access",
    ],
    sellauthUrl: "https://echocheatscc.mysellauth.com/product/fa-polo-prodigy-account",
    isBestValue: false,
    isUnavailable: false,
    paymentMethods: "Crypto: LTC, BTC",
  },
  {
    id: 5,
    name: "(FA) Lara Croft Account",
    category: "fortnite-accounts",
    image: fortniteLaraCroftAccountImage, 
    price: "4.99",
    currency: "USD",
    description: "Fortnite Lara Croft account resold by Echo.",
    features: [
      "Lara Croft account",
      "Instant delivery",
      "Account recovery information",
      "Discord support access",
    ],
    sellauthUrl: "https://echocheatscc.mysellauth.com/product/fa-lara-croft-account",
    isBestValue: false,
    isUnavailable: false,
    paymentMethods: "Crypto: LTC, BTC",
  },
  {
    id: 6,
    name: "(FA) Sweaty Account",
    category: "fortnite-accounts",
    image: fortniteSweatyAccountImage, 
    price: "19.99",
    currency: "USD",
    description: "Fortnite Sweaty account resold by Echo.",
    features: [
      "Sweaty account",
      "Instant delivery",
      "Account recovery information",
      "Discord support access",
    ],
    sellauthUrl: "https://echocheatscc.mysellauth.com/product/fa-sweaty-account",
    isBestValue: false,
    isUnavailable: false,
    paymentMethods: "Crypto: LTC, BTC",
  },
  {
    id: 7,
    name: "(FA) Chani Account",
    category: "fortnite-accounts",
    image: fortniteChaniAccountImage, 
    price: "7.99",
    currency: "USD",
    description: "Fortnite Chani account resold by Echo.",
    features: [
      "Chani account",
      "Instant delivery",
      "Account recovery information",
      "Discord support access",
    ],
    sellauthUrl: "https://echocheatscc.mysellauth.com/product/fa-chani-account",
    isBestValue: false,
    isUnavailable: false,
    paymentMethods: "Crypto: LTC, BTC",
  },
  {
    id: 8,
    name: "(FA) Axe of Champions 1.0 Account",
    category: "fortnite-accounts",
    image: fortniteAxeOfChampions10AccountImage, 
    price: "9.99",
    currency: "USD",
    description: "Fortnite Axe of Champions 1.0 account resold by Echo.",
    features: [
      "Axe of Champions 1.0 account",
      "Instant delivery",
      "Account recovery information",
      "Discord support access",
    ],
    sellauthUrl: "https://echocheatscc.mysellauth.com/product/fa-axe-of-champions-10-account",
    isBestValue: false,
    isUnavailable: false,
    paymentMethods: "Crypto: LTC, BTC",
  },
  {
    id: 9,
    name: "(FA) Ice Breaker Account",
    category: "fortnite-accounts",
    image: fortniteIceBreakerAccountImage, 
    price: "4.99",
    currency: "USD",
    description: "Fortnite Ice Breaker account resold by Echo.",
    features: [
      "Ice Breaker account",
      "Instant delivery",
      "Account recovery information",
      "Discord support access",
    ],
    sellauthUrl: "https://echocheatscc.mysellauth.com/product/fa-ice-breaker-account",
    isBestValue: false,
    isUnavailable: false,
    paymentMethods: "Crypto: LTC, BTC",
  },

];

export default function Purchase() {
  return (
    <>
      <div className="absolute top-screen left-0 right-0 -z-10 h-screen">
        <Image
          src={background1}
          alt="Background 1"
          width={1600}
          height={800}
          className="absolute inset-0 ml-[40px] object-cover mix-blend-lighten opacity-80"
          priority
        />
        <Image
          src={background2}
          alt="Background 2"
          width={1600}
          height={800}
          className="absolute inset-0 object-cover mix-blend-lighten opacity-80"
        />
      </div>
      <Header purchase/>

       {/* SVG Background Images - Absolute, below video */}

      <main className="relative z-10 min-h-screen pt-16">
        <Products products={productsData} />
      </main>
    </>
  );
}
