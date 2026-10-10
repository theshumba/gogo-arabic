import React from 'react';import {worldAccessReveal} from '../../game/systems/worldAccessMotion.js';import styles from './WorldAccess.module.css';
// Keeps the author's exact joined string and every combining vowel mark. No mastery-driven fading.
export default function WorldAccessArabic({text,words=Infinity,scale=1,as:Tag='p',className=''}){if(![1,1.25,1.5].includes(scale))throw Error('Unsupported Arabic scale');return <Tag lang="ar" dir="rtl" className={[styles.arabic,className].filter(Boolean).join(' ')} style={{'--world-access-arabic-scale':scale}}>{worldAccessReveal(text,words)}</Tag>;}
