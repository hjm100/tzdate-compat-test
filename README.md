# Date-fns Timezone Test Project

## Project Introduction

This is a project for testing and demonstrating timezone handling features of `date-fns`, `date-fns-tz`, and `@date-fns/tz` libraries. The project is primarily used to reproduce and test compatibility issues related to timezone handling in older browser versions.

## Features

- Test the behavior of `TZDate.tz()` method across different browser versions
- Demonstrate timezone conversion and date formatting
- Reproduce compatibility issues in older browser versions

## Installation

```bash
npm install
```

## Usage

### Development Mode

Start the development server with file watching:

```bash
npm run dev
```

### Build Project

Build for production:

```bash
npm run build
```

### Start Server

Build and start a local server:

```bash
npm start
```

## Project Structure

```
date-fns/
├── index.ts          # Main test script
├── index.html        # HTML entry file
├── build.js          # Build configuration
├── dist/             # Build output directory
│   └── index.js
├── images/           # Screenshot resources
│   ├── bug.png       # Bug screenshot
│   └── fix.png       # Fixed screenshot
├── ISSUE_CN.md       # Chinese issue report
├── ISSUE_EN.md       # English issue report
└── package.json      # Project configuration
```

## Known Issues

### Older Browser Compatibility Issue

In Chrome/91.0.4472.124 and below, the `TZDate.tz('Asia/Shanghai', originTime)` method returns incorrect values. This is because the `timeZoneName: "longOffset"` option used in the `tzOffset` method's `Intl.DateTimeFormat` is not supported in older browser versions.

**For more details, see:**

- [Chinese Issue Report](./ISSUE_CN.md)
- [English Issue Report](./ISSUE_EN.md)

## Test Code Example

```typescript
import { TZDate } from '@date-fns/tz';
import { fromZonedTime } from 'date-fns-tz';

const originTime = new Date();
const zoneTime = TZDate.tz('Asia/Shanghai', originTime);
console.log(zoneTime);
const utcDate = fromZonedTime(zoneTime, 'Asia/Shanghai').toISOString();
console.log(utcDate);
const nativeDate = new TZDate(utcDate, 'Asia/Shanghai');
console.log(nativeDate);
```
