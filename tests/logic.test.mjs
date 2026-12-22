import assert from'node:assert';import{makePosts,enquiryCheck}from'../src/logic.js';
assert.equal(makePosts('x').length,3);assert.deepEqual(makePosts('').map(p=>p.platform),['LinkedIn','X','Threads']);assert.match(makePosts('shipping weekly')[0].text,/shipping weekly/);
assert.equal(enquiryCheck({name:'A',email:'a@b.co',message:'hi'}),true);assert.equal(enquiryCheck({name:'A',email:'nope',message:'hi'}),false);
console.log('voicetopost tests pass');
