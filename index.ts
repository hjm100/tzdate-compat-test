import { fromZonedTime } from 'date-fns-tz';
import { TZDate } from '@date-fns/tz';

const originTime = new Date();
const zoneTime = TZDate.tz('Asia/Shanghai', originTime);
console.log(zoneTime);
const utcDate = fromZonedTime(zoneTime, 'Asia/Shanghai').toISOString();
console.log(utcDate);
const nativeDate = new TZDate(utcDate, 'Asia/Shanghai');
console.log(nativeDate);