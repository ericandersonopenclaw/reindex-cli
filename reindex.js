#!/usr/bin/env bun
const input = await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});
input.split('\n').forEach((l,i) => console.log(i + ': ' + l));
