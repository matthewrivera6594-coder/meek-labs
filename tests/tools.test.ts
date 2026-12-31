import { test } from 'node:test';
import assert from 'node:assert/strict';
import { subnet, risk } from '../src/lib/tools.ts';
test('IPv4 /24', () => assert.deepEqual(subnet('192.0.2.10/24'), {network:'192.0.2.0',mask:'255.255.255.0',last:'192.0.2.255',addresses:256,usable:254,firstHost:'192.0.2.1',lastHost:'192.0.2.254'}));
test('boundary prefixes', () => {assert.equal(subnet('0.0.0.0/0').addresses,4294967296); assert.equal(subnet('255.255.255.255/32').firstHost,'255.255.255.255'); assert.equal(subnet('192.0.2.3/31').usable,2);});
test('invalid IP', () => {for (const s of ['','256.0.0.1/24','1.2.3.4/33','1.2.3.4/-1']) assert.throws(() => subnet(s));});
test('risk score', () => {assert.deepEqual(risk(5,5),{score:25,level:'Critical'}); assert.equal(risk(2,3).level,'Moderate'); assert.throws(() => risk(0,5));});
