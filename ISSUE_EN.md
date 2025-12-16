# Bug Description

When using `TZDate.tz('Asia/Shanghai', originTime)` in older browser versions (Chrome/91.0.4472.124 and below), the `tzOffset` method returns incorrect values. This issue occurs because older browsers do not support the `timeZoneName: "longOffset"` option in `Intl.DateTimeFormat`, causing timezone offset calculation to fail.

## To Reproduce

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

## Output

In Chrome/91.0.4472.124 and below, the `tzOffset` method fails to correctly parse the timezone offset, resulting in incorrect values or exceptions being thrown.

## Expected Behavior

The `TZDate.tz` method should correctly create a date object in the specified timezone, and the `tzOffset` method should correctly calculate the timezone offset, working properly even in older browser versions.

## Actual Behavior

In older browsers, due to the lack of support for the `timeZoneName: "longOffset"` option in `Intl.DateTimeFormat`, the `tzOffset` method fails when parsing the timezone offset, causing:

1. Incorrect timezone offset values to be returned
2. Possible exceptions to be thrown
3. The `TZDate.tz` method to fail to correctly create date objects

## Investigation

The issue is located in the `tzOffset` function in `@date-fns/tz/tzOffset/index.js`. This function uses the `timeZoneName: "longOffset"` option of `Intl.DateTimeFormat` to obtain the timezone offset:

```javascript
const format = offsetFormatCache[timeZone] ||= new Intl.DateTimeFormat("en-US", {
  timeZone,
  timeZoneName: "longOffset"
}).format;
```

The `timeZoneName: "longOffset"` option is not supported in Chrome versions below 91, causing formatting to fail or return incorrect values.

## Screenshots

### Bug Screenshot

![Bug screenshot](./images/bug.png)

Image path: `./images/bug.png`

### Fixed Screenshot

![Fixed screenshot](./images/fix.png)

Image path: `./images/fix.png`

## Suggested Fix

It is necessary to add compatibility handling for older browsers in the `tzOffset` method. When `timeZoneName: "longOffset"` is not supported, a fallback solution should be used to parse the timezone offset. Consider:

1. Detecting whether the browser supports the `timeZoneName: "longOffset"` option
2. If not supported, using alternative methods to calculate the timezone offset (e.g., using other options of `Intl.DateTimeFormat` or manual calculation)
3. Ensuring correct timezone offset values are returned across all browser versions

## Environment

- Affected browsers: Chrome/91.0.4472.124 and below
- Reproduction script: `index.ts`
- Issue location: `@date-fns/tz/tzOffset/index.js`
