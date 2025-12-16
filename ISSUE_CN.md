# Bug 描述

当在低版本浏览器（Chrome/91.0.4472.124 以下版本）中使用 `TZDate.tz('Asia/Shanghai', originTime)` 方法时，`tzOffset` 方法会返回错误的值。该问题是由于低版本浏览器不支持 `Intl.DateTimeFormat` 的 `timeZoneName: "longOffset"` 选项，导致时区偏移量计算失败。

## 复现步骤

```typescript
import { TZDate } from "@date-fns/tz";
import { fromZonedTime } from "date-fns-tz";

const originTime = new Date();
const zoneTime = TZDate.tz('Asia/Shanghai', originTime);
console.log(zoneTime);
const utcDate = fromZonedTime(zoneTime, 'Asia/Shanghai').toISOString();
console.log(utcDate);
const nativeDate = new TZDate(utcDate, 'Asia/Shanghai');
console.log(nativeDate);
```

## 输出结果

在 Chrome/91.0.4472.124 以下版本中，`tzOffset` 方法无法正确解析时区偏移量，导致返回错误的值或抛出异常。

## 预期行为

`TZDate.tz` 方法应该能够正确创建指定时区的日期对象，`tzOffset` 方法应该能够正确计算时区偏移量，即使在低版本浏览器中也能正常工作。

## 实际行为

在低版本浏览器中，由于 `Intl.DateTimeFormat` 的 `timeZoneName: "longOffset"` 选项不被支持，`tzOffset` 方法在解析时区偏移量时失败，导致：

1. 返回错误的时区偏移量值
2. 可能抛出异常
3. `TZDate.tz` 方法无法正确创建日期对象

## 问题定位

问题定位在 `@date-fns/tz/tzOffset/index.js` 文件的 `tzOffset` 函数中。该函数使用了 `Intl.DateTimeFormat` 的 `timeZoneName: "longOffset"` 选项来获取时区偏移量：

```javascript
const format = offsetFormatCache[timeZone] ||= new Intl.DateTimeFormat("en-US", {
  timeZone,
  timeZoneName: "longOffset"
}).format;
```

`timeZoneName: "longOffset"` 选项在 Chrome 91 以下版本中不被支持，导致格式化失败或返回不正确的值。

## 截图

### Bug 截图

![Bug 截图](./images/bug.png)

图片地址：`./images/bug.png`

### 修复后截图

![修复后截图](./images/fix.png)

图片地址：`./images/fix.png`

## 建议修复方案

需要在 `tzOffset` 方法中添加对低版本浏览器的兼容性处理，当 `timeZoneName: "longOffset"` 不支持时，使用降级方案（fallback）来解析时区偏移量。可以考虑：

1. 检测浏览器是否支持 `timeZoneName: "longOffset"` 选项
2. 如果不支持，使用其他方式计算时区偏移量（例如使用 `Intl.DateTimeFormat` 的其他选项或手动计算）
3. 确保在所有浏览器版本中都能正确返回时区偏移量

## 环境信息

- 受影响浏览器：Chrome/91.0.4472.124 以下版本
- 复现脚本：`index.ts`
- 问题位置：`@date-fns/tz/tzOffset/index.js`
