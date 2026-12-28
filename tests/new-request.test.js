import assert from 'node:assert/strict';
import {after, before, test} from 'node:test';
import {startTestServer} from './support/app-server.js';

let app;
before(async () => { app = await startTestServer(); });
after(async () => { await app.stop(); });

// Đã sửa về 201 theo đúng tiêu chí #2 trong docs/criteria.md (nhóm chưa họp đổi quy tắc).
test('lịch bắt đầu đúng lúc lịch trước kết thúc (liền kề) được nhận theo tiêu chí #2', async () => {
  assert.equal((await app.book({date: '2099-07-06'})).status, 201);
  const response = await app.book({date: '2099-07-06', startTime: '10:00', endTime: '11:00'});
  assert.equal(response.status, 201);
});
