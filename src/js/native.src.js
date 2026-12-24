/* Bundled into js/native.js. Only does anything inside the Android app. */
import {Capacitor} from '@capacitor/core';
import {App} from '@capacitor/app';
import {TextToSpeech} from '@capacitor-community/text-to-speech';
import {KeepAwake} from '@capacitor-community/keep-awake';
if(Capacitor.isNativePlatform())window.NATIVE={
  speak:async(text,rate)=>{try{await TextToSpeech.speak({text,lang:'en-IN',rate})}catch(e){if(!/support|lang/i.test(e?.message||''))throw e;await TextToSpeech.speak({text,lang:'en-US',rate})}},
  stop:()=>TextToSpeech.stop(),
  awake:on=>on?KeepAwake.keepAwake():KeepAwake.allowSleep(),
  onBack:fn=>App.addListener('backButton',fn),
  exit:()=>App.exitApp()
};
