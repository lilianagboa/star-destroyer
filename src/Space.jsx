// Space represents the vast expanse of space. It is responsible for generating stars at random locations within its bounds every 2.5 seconds and manages the lifecycle of these stars.
// 
//  - Implement the logic to generate stars at random positions within the viewport (Hint: x position is `window.innerWidth - STAR_SIZE` multiplied by a random number within 0 and 1). Each star should have a unique identifier.
// - Implement a function to destroy a star by its ID.
// - Use `useEffect` to set up an interval that adds a new star to space every 2.5 seconds.
// - Ensure that you properly clean up the interval to avoid memory leaks and ensure performance efficiency.
// - Render `Star` for each star.

import React, { useState, useEffect } from 'react';

import Star from './Star';