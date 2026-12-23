import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import {Platform} from 'react-native';
import {AppData} from './types';
export const STORAGE_KEY='daily-life-tracking.v1.local';
export async function loadData():Promise<Partial<AppData>|null>{try{const raw=await AsyncStorage.getItem(STORAGE_KEY);return raw?JSON.parse(raw):null}catch{return null}}
export async function saveData(data:AppData){try{await AsyncStorage.setItem(STORAGE_KEY,JSON.stringify(data))}catch(e){console.warn('Daily Life Tracking could not save local data',e)}}
export type NotificationPermission='granted'|'denied'|'unavailable';
const parseTime=(time:string)=>{const m=/^(\d{1,2}):(\d{2})$/.exec(time);if(!m)return null;const hour=+m[1],minute=+m[2];return hour<=23&&minute<=59?hour*60+minute:null};
const weeklyTrigger=(day:number,minutes:number)=>{const dayShift=Math.floor(minutes/1440);const time=((minutes%1440)+1440)%1440;return{type:Notifications.SchedulableTriggerInputTypes.WEEKLY as const,weekday:((day+dayShift+7)%7)+1,hour:Math.floor(time/60),minute:time%60,channelId:'routine-reminders'};};
let scheduleQueue:Promise<NotificationPermission>=Promise.resolve('unavailable');
export function reschedule(data:AppData,requestPermission=false):Promise<NotificationPermission>{const run=()=>rescheduleNow(data,requestPermission),next=scheduleQueue.then(run,run);scheduleQueue=next;return next;}
async function rescheduleNow(data:AppData,requestPermission:boolean):Promise<NotificationPermission>{
 if(Platform.OS==='web')return'unavailable';
 try{
  await Notifications.cancelAllScheduledNotificationsAsync();
  if(!data.notifications)return'granted';
  if(Platform.OS==='android')await Notifications.setNotificationChannelAsync('routine-reminders',{name:'Routine reminders',importance:Notifications.AndroidImportance.HIGH,sound:'default'});
  let permission=await Notifications.getPermissionsAsync();
  if(permission.status!=='granted'&&requestPermission)permission=await Notifications.requestPermissionsAsync();
  if(permission.status!=='granted')return'denied';
  for(const block of data.routine){if(!block.enabled||block.reminderEnabled===false||!block.days?.length)continue;const start=parseTime(block.start),offset=Number.isFinite(block.reminderMinutes)?Math.max(0,Math.min(1440,Math.floor(block.reminderMinutes!))):10;if(start===null||offset===0)continue;for(const day of block.days){const when=start-offset;await Notifications.scheduleNotificationAsync({content:{title:'Routine reminder',body:`${block.title.trim()||'Routine'} starts in ${offset} ${offset===1?'minute':'minutes'}.`,sound:true},trigger:weeklyTrigger(day,when)});}}
  for(const habit of data.habits||[]){if(!habit.enabled||!habit.reminderEnabled)continue;const time=parseTime(habit.reminderTime||habit.reminder);if(time===null)continue;const days=habit.reminderDays?.length?habit.reminderDays:[0,1,2,3,4,5,6];for(const day of days)await Notifications.scheduleNotificationAsync({content:{title:'Habit reminder',body:`${habit.name.trim()||'Habit'} · time to follow through.`,sound:true},trigger:weeklyTrigger(day,time)});}
  for(const reminder of data.reminders){if(!reminder.enabled)continue;const time=parseTime(reminder.time);if(time===null)continue;const days=reminder.days?.length?reminder.days:[1,2,3,4,5];for(const day of days)await Notifications.scheduleNotificationAsync({content:{title:reminder.title||'Daily Life Tracking',body:reminder.label,sound:true},trigger:weeklyTrigger(day,time)});}
  return'granted';
 }catch(e){console.warn('Daily Life Tracking notifications unavailable',e);return'unavailable'}
}
