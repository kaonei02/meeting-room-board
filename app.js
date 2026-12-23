'use strict';

// 衝突檢查：由 index.html 與 test.html 共用，不碰 DOM
// 回傳第一筆與 candidate 衝突的預約，沒有衝突時回傳 undefined
// 時段為半開區間，前後相接不算衝突
function findConflict(candidate, bookings) {
  return bookings.find(b => b.roomId === candidate.roomId && b.date === candidate.date
    && candidate.start < b.end && candidate.end > b.start);
}
